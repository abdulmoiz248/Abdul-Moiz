import { NextResponse } from "next/server"
import { getSupabaseAdmin } from "@/lib/supabaseAdmin"
import { issueAccessToken } from "@/lib/accessToken"

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const code = typeof body?.code === "string" ? body.code.trim() : ""

  if (!code) {
    return NextResponse.json({ success: false, error: "Enter a code." }, { status: 400 })
  }

  try {
    const supabase = getSupabaseAdmin()
    const { data, error } = await supabase
      .from("access_codes")
      .select("id")
      .eq("code", code)
      .eq("active", true)
      .maybeSingle()

    if (error) {
      console.error("Supabase access-code lookup failed:", error)
      return NextResponse.json({ success: false, error: "Could not verify code." }, { status: 500 })
    }

    if (!data) {
      return NextResponse.json({ success: false, error: "Invalid or inactive code." }, { status: 401 })
    }

    const token = issueAccessToken()
    return NextResponse.json({ success: true, token })
  } catch (err) {
    console.error("Access verify error:", err)
    return NextResponse.json({ success: false, error: "Server not configured." }, { status: 500 })
  }
}
