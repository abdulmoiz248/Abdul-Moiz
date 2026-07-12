import { createHmac, timingSafeEqual } from "crypto"

const TOKEN_TTL_MS = 24 * 60 * 60 * 1000 // 24 hours

function base64url(input: Buffer | string) {
  return Buffer.from(input).toString("base64url")
}

function sign(payload: string, secret: string) {
  return createHmac("sha256", secret).update(payload).digest("base64url")
}

/** Issues a signed, expiring token after a valid access code was checked. No DB call needed to verify it later. */
export function issueAccessToken(): string {
  const secret = process.env.ACCESS_TOKEN_SECRET
  if (!secret) throw new Error("ACCESS_TOKEN_SECRET is not configured")

  const payload = base64url(JSON.stringify({ exp: Date.now() + TOKEN_TTL_MS }))
  const signature = sign(payload, secret)
  return `${payload}.${signature}`
}

export function verifyAccessToken(token: string | null | undefined): boolean {
  const secret = process.env.ACCESS_TOKEN_SECRET
  if (!secret || !token) return false

  const [payload, signature] = token.split(".")
  if (!payload || !signature) return false

  const expectedSignature = sign(payload, secret)
  const a = Buffer.from(signature)
  const b = Buffer.from(expectedSignature)
  if (a.length !== b.length || !timingSafeEqual(a, b)) return false

  try {
    const { exp } = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"))
    return typeof exp === "number" && exp > Date.now()
  } catch {
    return false
  }
}
