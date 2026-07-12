'use client'

import { useEffect, useState } from 'react'
import { Briefcase, Check, Copy, Loader2, Lock, LogOut, Plus, Sparkles, X } from 'lucide-react'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

const STORAGE_KEY = 'jobAssistantAccessToken'

type ApplicationType = 'upwork' | 'job'

interface QuestionAnswer {
  id: number
  question: string
  answer: string
  loading: boolean
  error: string | null
}

let nextQuestionId = 1

function readStoredToken(): string | null {
  if (typeof window === 'undefined') return null
  return window.localStorage.getItem(STORAGE_KEY)
}

async function streamToState(
  res: Response,
  onChunk: (fullTextSoFar: string) => void
): Promise<string> {
  if (!res.body) throw new Error('No response body')
  const reader = res.body.getReader()
  const decoder = new TextDecoder()
  let full = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break
    full += decoder.decode(value, { stream: true })
    onChunk(full)
  }

  return full
}

function MarkdownBlock({ content }: { content: string }) {
  return (
    <div className="space-y-3 text-sm leading-relaxed text-foreground [&>*:first-child]:mt-0 [&>*:last-child]:mb-0">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          p: ({ children }) => <p className="leading-relaxed">{children}</p>,
          strong: ({ children }) => <strong className="font-semibold text-accent">{children}</strong>,
          ul: ({ children }) => <ul className="list-disc space-y-1 pl-4">{children}</ul>,
          ol: ({ children }) => <ol className="list-decimal space-y-1 pl-4">{children}</ol>,
          h1: ({ children }) => <p className="font-semibold text-accent">{children}</p>,
          h2: ({ children }) => <p className="font-semibold text-accent">{children}</p>,
          h3: ({ children }) => <p className="font-semibold text-accent">{children}</p>,
        }}
      >
        {content}
      </ReactMarkdown>
    </div>
  )
}

function AccessGate({ onUnlocked }: { onUnlocked: (token: string) => void }) {
  const [code, setCode] = useState('')
  const [error, setError] = useState<string | null>(null)
  const [loading, setLoading] = useState(false)

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    if (!code.trim() || loading) return

    setLoading(true)
    setError(null)

    try {
      const res = await fetch('/api/access/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code: code.trim() }),
      })
      const data = await res.json()

      if (!res.ok || !data.success) {
        setError(data.error || 'Invalid code.')
        return
      }

      window.localStorage.setItem(STORAGE_KEY, data.token)
      onUnlocked(data.token)
    } catch {
      setError('Could not reach the server. Try again.')
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-sm rounded-2xl border border-white/10 bg-white/5 p-8 text-center"
      >
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-2xl bg-accent/10 text-accent">
          <Lock className="h-5 w-5" />
        </div>
        <h1 className="mb-2 text-lg font-semibold text-foreground">Private Tool</h1>
        <p className="mb-6 text-sm text-muted-foreground">Enter your access code to continue.</p>
        <input
          type="password"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          placeholder="Access code"
          autoFocus
          className="mb-3 w-full rounded-full border border-white/10 bg-background px-4 py-2.5 text-center text-sm text-foreground placeholder:text-muted-foreground focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30"
        />
        {error && <p className="mb-3 text-xs text-red-400">{error}</p>}
        <button
          type="submit"
          disabled={loading || !code.trim()}
          className="w-full rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-background transition-opacity disabled:opacity-50"
        >
          {loading ? 'Checking...' : 'Unlock'}
        </button>
      </form>
    </div>
  )
}

export default function JobAssistantClient() {
  const [token, setToken] = useState<string | null>(null)
  const [checkedStorage, setCheckedStorage] = useState(false)

  const [type, setType] = useState<ApplicationType>('job')
  const [jobDescription, setJobDescription] = useState('')
  const [questionRows, setQuestionRows] = useState<{ id: number; text: string }[]>([])

  const [letter, setLetter] = useState('')
  const [isGeneratingLetter, setIsGeneratingLetter] = useState(false)
  const [letterError, setLetterError] = useState<string | null>(null)
  const [letterCopied, setLetterCopied] = useState(false)

  const [answers, setAnswers] = useState<QuestionAnswer[]>([])

  useEffect(() => {
    setToken(readStoredToken())
    setCheckedStorage(true)
  }, [])

  function handleLogout() {
    window.localStorage.removeItem(STORAGE_KEY)
    setToken(null)
  }

  function addQuestionRow() {
    setQuestionRows((rows) => [...rows, { id: nextQuestionId++, text: '' }])
  }

  function updateQuestionRow(id: number, text: string) {
    setQuestionRows((rows) => rows.map((r) => (r.id === id ? { ...r, text } : r)))
  }

  function removeQuestionRow(id: number) {
    setQuestionRows((rows) => rows.filter((r) => r.id !== id))
  }

  async function generateLetter(tok: string) {
    setIsGeneratingLetter(true)
    setLetterError(null)
    setLetter('')
    setLetterCopied(false)

    try {
      const res = await fetch('/api/job-assistant/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: tok, type, jobDescription, mode: 'letter' }),
      })

      if (res.status === 401) {
        window.localStorage.removeItem(STORAGE_KEY)
        setToken(null)
        return
      }

      const full = await streamToState(res, setLetter)
      if (!res.ok && !full) throw new Error('Generation failed')
    } catch {
      setLetterError('Something went wrong. Please try again.')
    } finally {
      setIsGeneratingLetter(false)
    }
  }

  async function generateAnswerFor(tok: string, id: number, questionText: string) {
    try {
      const res = await fetch('/api/job-assistant/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ token: tok, type, jobDescription, mode: 'question', question: questionText }),
      })

      if (res.status === 401) {
        window.localStorage.removeItem(STORAGE_KEY)
        setToken(null)
        return
      }

      const full = await streamToState(res, (text) =>
        setAnswers((prev) => prev.map((a) => (a.id === id ? { ...a, answer: text } : a)))
      )

      if (!res.ok && !full) throw new Error('Generation failed')
      setAnswers((prev) => prev.map((a) => (a.id === id ? { ...a, loading: false } : a)))
    } catch {
      setAnswers((prev) =>
        prev.map((a) => (a.id === id ? { ...a, loading: false, error: 'Failed to answer this one.' } : a))
      )
    }
  }

  async function handleGenerate() {
    if (!token || !jobDescription.trim() || isGeneratingLetter) return

    const activeQuestions = questionRows.map((r) => r.text.trim()).filter(Boolean)
    setAnswers(activeQuestions.map((q, i) => ({ id: i, question: q, answer: '', loading: true, error: null })))

    // The letter and every question are generated independently and in
    // parallel — each is its own isolated Gemini call, so one slow or
    // failed question never blocks the letter or any other question.
    generateLetter(token)
    activeQuestions.forEach((q, i) => generateAnswerFor(token, i, q))
  }

  async function handleCopyLetter() {
    if (!letter) return
    await navigator.clipboard.writeText(letter)
    setLetterCopied(true)
    setTimeout(() => setLetterCopied(false), 2000)
  }

  if (!checkedStorage) return null
  if (!token) return <AccessGate onUnlocked={setToken} />

  const hasResults = letter || isGeneratingLetter || answers.length > 0

  return (
    <div className="min-h-screen bg-background pt-24 pb-16">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute right-0 top-0 h-[600px] w-[600px] rounded-full bg-accent/5 blur-[150px]" />
        <div className="absolute bottom-0 left-0 h-[500px] w-[500px] rounded-full bg-primary/5 blur-[120px]" />
      </div>

      <div className="container relative z-10 mx-auto max-w-3xl px-4">
        <div className="mb-8 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-accent/10 text-accent">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-xl font-bold text-foreground">Job Assistant</h1>
              <p className="text-xs text-muted-foreground">Cover letters &amp; Upwork proposals, grounded in your real work.</p>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <LogOut className="h-3.5 w-3.5" />
            Lock
          </button>
        </div>

        <div className="space-y-5 rounded-2xl border border-white/10 bg-white/5 p-6">
          {/* Type toggle */}
          <div className="flex gap-2">
            {(['job', 'upwork'] as ApplicationType[]).map((t) => (
              <button
                key={t}
                onClick={() => setType(t)}
                className={`flex-1 rounded-full px-4 py-2 text-sm font-medium transition-all ${
                  type === t
                    ? 'bg-accent text-background'
                    : 'border border-white/10 bg-white/5 text-muted-foreground hover:text-foreground'
                }`}
              >
                {t === 'job' ? 'Job / Cover Letter' : 'Upwork Proposal'}
              </button>
            ))}
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium uppercase tracking-wide text-muted-foreground">
              Job description
            </label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="Paste the job post or listing here..."
              rows={8}
              className="w-full resize-y rounded-xl border border-white/10 bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30"
            />
          </div>

          {/* Dynamic question list — each one gets its own independent generation */}
          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <label className="block text-xs font-medium uppercase tracking-wide text-muted-foreground">
                Specific questions (optional)
              </label>
              <button
                onClick={addQuestionRow}
                className="flex items-center gap-1 rounded-full border border-white/10 bg-white/5 px-2.5 py-1 text-xs text-muted-foreground transition-colors hover:border-accent/50 hover:text-foreground"
              >
                <Plus className="h-3 w-3" />
                Add question
              </button>
            </div>

            {questionRows.length === 0 ? (
              <p className="rounded-xl border border-dashed border-white/10 px-4 py-3 text-xs text-muted-foreground">
                No questions added. Each one you add gets answered independently, separate from the main letter.
              </p>
            ) : (
              <div className="space-y-2">
                {questionRows.map((row, i) => (
                  <div key={row.id} className="flex items-center gap-2">
                    <span className="w-5 shrink-0 text-center text-xs text-muted-foreground">{i + 1}.</span>
                    <input
                      type="text"
                      value={row.text}
                      onChange={(e) => updateQuestionRow(row.id, e.target.value)}
                      placeholder="e.g. How would you approach this project?"
                      className="w-full rounded-full border border-white/10 bg-background px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:border-accent/50 focus:outline-none focus:ring-1 focus:ring-accent/30"
                    />
                    <button
                      onClick={() => removeQuestionRow(row.id)}
                      aria-label="Remove question"
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-white/10 hover:text-foreground"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>

          <button
            onClick={handleGenerate}
            disabled={!jobDescription.trim() || isGeneratingLetter}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-accent px-4 py-3 text-sm font-semibold text-background transition-opacity disabled:opacity-50"
          >
            <Sparkles className="h-4 w-4" />
            {isGeneratingLetter ? 'Generating...' : 'Generate'}
          </button>
        </div>

        {hasResults && (
          <div className="mt-6 space-y-4">
            {/* Main letter/proposal */}
            <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
              <div className="mb-3 flex items-center justify-between">
                <h2 className="text-sm font-semibold text-foreground">
                  {type === 'upwork' ? 'Upwork Proposal' : 'Cover Letter'}
                </h2>
                {letter && !isGeneratingLetter && (
                  <button
                    onClick={handleCopyLetter}
                    className="flex items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
                  >
                    {letterCopied ? <Check className="h-3.5 w-3.5 text-accent" /> : <Copy className="h-3.5 w-3.5" />}
                    {letterCopied ? 'Copied' : 'Copy'}
                  </button>
                )}
              </div>
              {letterError ? (
                <p className="text-sm text-red-400">{letterError}</p>
              ) : letter ? (
                <MarkdownBlock content={letter} />
              ) : (
                <LoadingDots />
              )}
            </div>

            {/* Independently-generated question answers */}
            {answers.map((a) => (
              <QuestionAnswerCard key={a.id} answer={a} />
            ))}
          </div>
        )}
      </div>
    </div>
  )
}

function LoadingDots() {
  return (
    <span className="inline-flex items-center gap-1 text-muted-foreground">
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.3s]" />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground [animation-delay:-0.15s]" />
      <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-muted-foreground" />
    </span>
  )
}

function QuestionAnswerCard({ answer }: { answer: QuestionAnswer }) {
  const [copied, setCopied] = useState(false)

  async function handleCopy() {
    if (!answer.answer) return
    await navigator.clipboard.writeText(answer.answer)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
      <div className="mb-3 flex items-start justify-between gap-3">
        <div className="flex items-start gap-2">
          {answer.loading && <Loader2 className="mt-0.5 h-3.5 w-3.5 shrink-0 animate-spin text-accent" />}
          <p className="text-sm font-semibold text-foreground">{answer.question}</p>
        </div>
        {answer.answer && !answer.loading && (
          <button
            onClick={handleCopy}
            className="flex shrink-0 items-center gap-1.5 rounded-full border border-white/10 bg-white/5 px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-accent" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? 'Copied' : 'Copy'}
          </button>
        )}
      </div>
      {answer.error ? (
        <p className="text-sm text-red-400">{answer.error}</p>
      ) : answer.answer ? (
        <MarkdownBlock content={answer.answer} />
      ) : (
        <LoadingDots />
      )}
    </div>
  )
}
