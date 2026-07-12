import { GoogleGenerativeAI } from "@google/generative-ai"
import { verifyAccessToken } from "@/lib/accessToken"
import { buildLetterPrompt, buildQuestionPrompt, type ApplicationType } from "@/lib/jobAssistantPrompt"

export const runtime = "nodejs"

const MAX_JOB_DESCRIPTION_LENGTH = 8000
const MAX_QUESTION_LENGTH = 1000

export async function POST(req: Request) {
  const apiKey = process.env.GEMINI_API_KEY
  if (!apiKey) {
    return new Response("Generator is not configured on the server.", { status: 500 })
  }

  const body = await req.json().catch(() => null)
  const token = body?.token as string | undefined

  if (!verifyAccessToken(token)) {
    return new Response("Unauthorized.", { status: 401 })
  }

  const type = body?.type as ApplicationType | undefined
  const jobDescription = typeof body?.jobDescription === "string" ? body.jobDescription : ""
  const mode = body?.mode === "question" ? "question" : "letter"
  const question = typeof body?.question === "string" ? body.question : ""

  if (type !== "upwork" && type !== "job") {
    return new Response("Invalid application type.", { status: 400 })
  }
  if (!jobDescription.trim()) {
    return new Response("Job description is required.", { status: 400 })
  }
  if (jobDescription.length > MAX_JOB_DESCRIPTION_LENGTH) {
    return new Response("Job description is too long.", { status: 400 })
  }
  if (mode === "question") {
    if (!question.trim()) {
      return new Response("Question is required.", { status: 400 })
    }
    if (question.length > MAX_QUESTION_LENGTH) {
      return new Response("Question is too long.", { status: 400 })
    }
  }

  const prompt =
    mode === "question"
      ? buildQuestionPrompt({ type, jobDescription, question })
      : buildLetterPrompt({ type, jobDescription })

  const genAI = new GoogleGenerativeAI(apiKey)
  const model = genAI.getGenerativeModel({
    model: process.env.GEMINI_MODEL || "gemini-2.0-flash",
    generationConfig: {
      temperature: 0.8,
      // Generous ceiling: "thinking" models (e.g. gemini-2.5/3.x) spend part of
      // this budget on hidden reasoning tokens before any visible text comes
      // out, so a low cap here truncates the actual answer almost immediately.
      maxOutputTokens: mode === "question" ? 1024 : 4096,
      // Skip hidden reasoning entirely where the model supports it, so the
      // full token budget goes to the visible letter/answer instead.
      thinkingConfig: { thinkingBudget: 0 },
    } as Record<string, unknown>,
  })

  const stream = new ReadableStream<Uint8Array>({
    async start(controller) {
      const encoder = new TextEncoder()
      try {
        const result = await model.generateContentStream({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
        })

        for await (const chunk of result.stream) {
          const text = chunk.text()
          if (text) controller.enqueue(encoder.encode(text))
        }
        controller.close()
      } catch (err) {
        console.error("Job assistant generation error:", err)
        controller.enqueue(encoder.encode("\n\nSomething went wrong generating this. Please try again."))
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
