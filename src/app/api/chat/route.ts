import { GoogleGenerativeAI, type Content, type Part } from "@google/generative-ai"
import { chatToolDeclarations, executeChatTool, getSystemInstruction } from "@/lib/chatTools"

export const runtime = "nodejs"
export const maxDuration = 60

const MAX_TOOL_ROUNDS = 4
const MAX_HISTORY_MESSAGES = 12
const MAX_MESSAGE_LENGTH = 2000

interface ChatMessage {
  role: "user" | "assistant"
  content: string
}

function toGeminiHistory(messages: ChatMessage[]): Content[] {
  // Gemini requires chat history to start with a 'user' turn — drop any
  // leading assistant message (e.g. the client-side greeting bubble).
  const firstUserIndex = messages.findIndex((m) => m.role === "user")
  const trimmed = firstUserIndex === -1 ? [] : messages.slice(firstUserIndex)

  return trimmed.map((m) => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }))
}

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return new Response("Chat is not configured on the server.", { status: 500 })
  }

  const body = await req.json().catch(() => null)
  const messages = body?.messages as ChatMessage[] | undefined

  if (!messages || messages.length === 0) {
    return new Response("No message provided.", { status: 400 })
  }

  const last = messages[messages.length - 1]
  if (!last || last.role !== "user" || !last.content?.trim()) {
    return new Response("Last message must be from the user.", { status: 400 })
  }
  if (last.content.length > MAX_MESSAGE_LENGTH) {
    return new Response("Message too long.", { status: 400 })
  }

  const contents: Content[] = [
    ...toGeminiHistory(messages.slice(0, -1).slice(-MAX_HISTORY_MESSAGES)),
    { role: "user", parts: [{ text: last.content }] },
  ]

  const genAI = new GoogleGenerativeAI(apiKey)
  const model = genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL || "gemini-2.0-flash",
    systemInstruction: getSystemInstruction(),
    tools: [{ functionDeclarations: chatToolDeclarations }],
    generationConfig: {
      temperature: 0.6,
      maxOutputTokens: 512,
    },
  })

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const encoder = new TextEncoder()

      // Streams the final text in small word-sized flushes so the UI still
      // gets a fast, token-by-token feel without relying on Gemini's raw
      // stream aggregation (see note below on why that's avoided).
      async function typeOut(text: string) {
        const pieces = text.split(/(\s+)/)
        for (const piece of pieces) {
          if (!piece) continue
          controller.enqueue(encoder.encode(piece))
          await new Promise((r) => setTimeout(r, 10))
        }
      }

      try {
        for (let round = 0; round < MAX_TOOL_ROUNDS; round++) {
          // Non-streaming on purpose: Gemini's "thinking" models attach a
          // thought_signature to functionCall parts that must be replayed
          // back verbatim on the next turn. The SDK's stream-chunk
          // aggregation drops unknown fields like that during its merge,
          // which corrupts the replay. A single non-streamed response has
          // no merge step, so every field survives intact.
          const result = await model.generateContent({ contents })
          const response = result.response
          const modelParts: Part[] = response.candidates?.[0]?.content?.parts ?? []
          contents.push({ role: "model", parts: modelParts })

          const functionCalls = response.functionCalls()
          if (!functionCalls || functionCalls.length === 0) {
            await typeOut(response.text())
            controller.close()
            return
          }

          const functionResponseParts: Part[] = await Promise.all(
            functionCalls.map(async (call) => ({
              functionResponse: {
                name: call.name,
                response: {
                  result: await executeChatTool(call.name, (call.args ?? {}) as Record<string, unknown>),
                },
              },
            }))
          )

          // Function responses must occupy their own turn with role "function",
          // immediately following the model turn that requested them.
          contents.push({ role: "function", parts: functionResponseParts })
        }

        controller.enqueue(
          encoder.encode("\n\n(I had trouble finishing that lookup — try rephrasing your question.)")
        )
        controller.close()
      } catch (err) {
        console.error("Chat stream error:", err)
        controller.enqueue(
          encoder.encode("Sorry, something went wrong on my end. Please try again in a moment.")
        )
        controller.close()
      }
    },
  })

  return new Response(stream, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-cache",
    },
  })
}
