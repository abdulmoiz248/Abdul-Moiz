import nodemailer from "nodemailer"

export interface BookCallInput {
  name: string
  email: string
  message?: string
  date: string
  dateFormatted?: string
  time: string
  meetingType: string
}

export interface BookCallResult {
  success: boolean
  error?: string
}

function computeMeetingWindow(date: string, time: string, meetingType: string) {
  const startDate = new Date(date)
  if (isNaN(startDate.getTime())) {
    throw new Error(`Invalid date: ${date}`)
  }

  const [timeStr, period] = time.split(" ")
  const [hours, minutes] = timeStr.split(":")
  let hour = parseInt(hours)

  if (period === "PM" && hour !== 12) hour += 12
  if (period === "AM" && hour === 12) hour = 0

  startDate.setHours(hour, parseInt(minutes || "0"), 0, 0)

  if (isNaN(startDate.getTime())) {
    throw new Error(`Invalid date/time combination: ${date} ${time}`)
  }

  const duration = meetingType.includes("15 min") ? 15 : meetingType.includes("30 min") ? 30 : 60
  const endDate = new Date(startDate.getTime() + duration * 60000)

  return { startDate, endDate }
}

function toICSDate(d: Date) {
  if (isNaN(d.getTime())) throw new Error("Invalid date object")
  return d.toISOString().replace(/[-:]/g, "").split(".")[0] + "Z"
}

function generateICS(name: string, email: string, date: string, time: string, meetingType: string, message: string) {
  const { startDate, endDate } = computeMeetingWindow(date, time, meetingType)

  return `BEGIN:VCALENDAR
VERSION:2.0
PRODID:-//Portfolio//Book Call//EN
CALSCALE:GREGORIAN
METHOD:REQUEST
BEGIN:VEVENT
DTSTART:${toICSDate(startDate)}
DTEND:${toICSDate(endDate)}
DTSTAMP:${toICSDate(new Date())}
ORGANIZER;CN=Abdul Moiz:mailto:moiz20920@gmail.com
ATTENDEE;CN=${name};RSVP=TRUE:mailto:${email}
SUMMARY:${meetingType} - Portfolio Call
DESCRIPTION:Meeting Type: ${meetingType}\\n\\nClient: ${name}\\nEmail: ${email}\\n\\nMessage: ${message || "No message provided"}\\n\\nThis is a scheduled call booking from your portfolio website.
LOCATION:Video Call (Link will be shared)
STATUS:CONFIRMED
SEQUENCE:0
BEGIN:VALARM
TRIGGER:-PT15M
ACTION:DISPLAY
DESCRIPTION:Reminder: ${meetingType} in 15 minutes
END:VALARM
END:VEVENT
END:VCALENDAR`
}

/** One-click "Add to Google Calendar" link — no OAuth needed, works for any Google account. */
function buildGoogleCalendarLink({
  name,
  email,
  date,
  time,
  meetingType,
  message,
}: {
  name: string
  email: string
  date: string
  time: string
  meetingType: string
  message?: string
}) {
  const { startDate, endDate } = computeMeetingWindow(date, time, meetingType)
  const dates = `${toICSDate(startDate)}/${toICSDate(endDate)}`
  const details = `Meeting Type: ${meetingType}\nClient: ${name} (${email})\n\n${message || "No message provided"}\n\nBooked via Abdul Moiz's portfolio.`

  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${meetingType} - Portfolio Call with ${name}`,
    dates,
    details,
    location: "Video Call (link shared before the meeting)",
  })

  return `https://calendar.google.com/calendar/render?${params.toString()}`
}

// ─────────────────────────── Email theme (matches the portfolio's dark/emerald look) ───────────────────────────

const THEME = {
  bg: "#05070d",
  card: "#0c1220",
  cardBorder: "rgba(255,255,255,0.08)",
  fieldBg: "rgba(255,255,255,0.03)",
  accent: "#22c55e",
  accentSoft: "rgba(34,197,94,0.12)",
  text: "#f1f5f9",
  muted: "#94a3b8",
  font: "-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif",
}

// Inline Lucide-style SVG icons (no external images/fonts — safest for email clients).
function lucideIcon(name: "calendar" | "check" | "user" | "mail" | "video" | "clock" | "message", color: string, size = 20) {
  const paths: Record<string, string> = {
    calendar:
      '<path d="M8 2v4"/><path d="M16 2v4"/><rect width="18" height="18" x="3" y="4" rx="2"/><path d="M3 10h18"/>',
    check: '<path d="M21.801 10A10 10 0 1 1 17 3.335"/><path d="m9 11 3 3L22 4"/>',
    user: '<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>',
    mail: '<rect width="20" height="16" x="2" y="4" rx="2"/><path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>',
    video: '<path d="m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.933a.5.5 0 0 0-.752-.432L16 10.5"/><rect x="2" y="6" width="14" height="12" rx="2"/>',
    clock: '<circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/>',
    message: '<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>',
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="vertical-align:middle;display:inline-block;">${paths[name]}</svg>`
}

function emailShell(bodyHtml: string) {
  return `
    <!DOCTYPE html>
    <html>
    <body style="margin:0;padding:0;background-color:${THEME.bg};font-family:${THEME.font};">
      <table width="100%" cellpadding="0" cellspacing="0" style="background-color:${THEME.bg};padding:40px 20px;">
        <tr><td align="center">
          <table width="580" cellpadding="0" cellspacing="0" style="background-color:${THEME.card};border:1px solid ${THEME.cardBorder};border-radius:16px;overflow:hidden;">
            ${bodyHtml}
          </table>
        </td></tr>
      </table>
    </body>
    </html>
  `
}

function headerBlock({
  title,
  subtitle,
  icon,
}: {
  title: string
  subtitle: string
  icon: Parameters<typeof lucideIcon>[0]
}) {
  return `
    <tr><td style="padding:36px 32px 28px;background:linear-gradient(135deg,rgba(34,197,94,0.15) 0%,rgba(5,7,13,0) 70%);border-bottom:1px solid ${THEME.cardBorder};">
      <table role="presentation" cellpadding="0" cellspacing="0" style="margin-bottom:18px;">
        <tr><td width="48" height="48" align="center" valign="middle" style="background:linear-gradient(135deg,#22c55e,#059669);border-radius:14px;">
          ${lucideIcon(icon, "#05070d", 22)}
        </td></tr>
      </table>
      <h1 style="margin:0;color:${THEME.text};font-size:24px;font-weight:700;letter-spacing:-0.02em;">${title}</h1>
      <p style="margin:8px 0 0;color:${THEME.muted};font-size:14px;">${subtitle}</p>
    </td></tr>
  `
}

function detailRow(icon: Parameters<typeof lucideIcon>[0], label: string, value: string) {
  return `
    <tr><td style="padding:10px 0;border-bottom:1px solid ${THEME.cardBorder};">
      <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
        <tr>
          <td width="28" valign="top" style="padding-top:2px;">${lucideIcon(icon, THEME.accent, 16)}</td>
          <td valign="top">
            <span style="color:${THEME.muted};font-size:12px;display:block;margin-bottom:4px;letter-spacing:0.03em;text-transform:uppercase;">${label}</span>
            <span style="color:${THEME.text};font-size:15px;font-weight:600;">${value}</span>
          </td>
        </tr>
      </table>
    </td></tr>
  `
}

function calendarButton(gcalLink: string) {
  return `
    <tr><td style="padding:0 32px 28px;">
      <a href="${gcalLink}" target="_blank" style="display:block;text-align:center;background:linear-gradient(135deg,#22c55e,#059669);color:#05070d;text-decoration:none;font-weight:700;font-size:14px;padding:14px 20px;border-radius:12px;">
        ${lucideIcon("calendar", "#05070d", 16)} &nbsp;Add to Google Calendar
      </a>
      <p style="margin:10px 0 0;color:${THEME.muted};font-size:12px;text-align:center;">A .ics file is also attached for Outlook / Apple Calendar.</p>
    </td></tr>
  `
}

function footerBlock() {
  return `
    <tr><td style="padding:24px 32px;border-top:1px solid ${THEME.cardBorder};background-color:rgba(255,255,255,0.02);">
      <p style="margin:0;color:${THEME.muted};font-size:12px;text-align:center;">Abdul Moiz's Portfolio &middot; © ${new Date().getFullYear()}</p>
    </td></tr>
  `
}

function adminEmailHtml({
  name,
  email,
  meetingType,
  dateFormatted,
  time,
  message,
  gcalLink,
}: {
  name: string
  email: string
  meetingType: string
  dateFormatted: string
  time: string
  message?: string
  gcalLink: string
}) {
  const hasMessage = Boolean(message && message.trim())

  return emailShell(`
    ${headerBlock({ title: "New Call Booking", subtitle: "A visitor just booked time on your portfolio", icon: "calendar" })}
    <tr><td style="padding:28px 32px 8px;">
      <table width="100%">
        ${detailRow("user", "Client", name)}
        ${detailRow("mail", "Email", `<a href="mailto:${email}" style="color:${THEME.accent};text-decoration:none;">${email}</a>`)}
        ${detailRow("video", "Meeting Type", meetingType)}
        ${detailRow("calendar", "Date", dateFormatted)}
        ${detailRow("clock", "Time", `${time} (PK local time)`)}
      </table>
    </td></tr>
    <tr><td style="padding:20px 32px 8px;">
      <div style="background-color:${THEME.fieldBg};border-left:3px solid ${THEME.accent};border-radius:8px;padding:14px 16px;">
        <table role="presentation" cellpadding="0" cellspacing="0" width="100%">
          <tr>
            <td width="24" valign="top">${lucideIcon("message", THEME.accent, 15)}</td>
            <td valign="top">
              <span style="color:${THEME.muted};font-size:12px;display:block;margin-bottom:6px;text-transform:uppercase;letter-spacing:0.03em;">Message</span>
              <p style="margin:0;color:${hasMessage ? THEME.text : THEME.muted};font-size:14px;line-height:1.6;${hasMessage ? "" : "font-style:italic;"}">${hasMessage ? message : "No message provided — anonymous booking."}</p>
            </td>
          </tr>
        </table>
      </div>
    </td></tr>
    <tr><td style="height:8px;"></td></tr>
    ${calendarButton(gcalLink)}
    ${footerBlock()}
  `)
}

function confirmationEmailHtml({
  name,
  meetingType,
  dateFormatted,
  time,
  gcalLink,
}: {
  name: string
  meetingType: string
  dateFormatted: string
  time: string
  gcalLink: string
}) {
  return emailShell(`
    ${headerBlock({ title: "Meeting Confirmed!", subtitle: "Your call with Abdul Moiz is locked in", icon: "check" })}
    <tr><td style="padding:28px 32px 8px;">
      <p style="margin:0 0 20px;color:${THEME.text};font-size:15px;line-height:1.6;">Hi ${name}, thanks for booking a call — I'm looking forward to it. Here are your details:</p>
      <table width="100%" style="background-color:${THEME.fieldBg};border:1px solid ${THEME.cardBorder};border-radius:12px;padding:6px 16px;">
        ${detailRow("video", "Meeting Type", meetingType)}
        ${detailRow("calendar", "Date", dateFormatted)}
        ${detailRow("clock", "Time", `${time} (PK local time)`)}
      </table>
    </td></tr>
    <tr><td style="height:8px;"></td></tr>
    ${calendarButton(gcalLink)}
    <tr><td style="padding:0 32px 28px;">
      <div style="background-color:${THEME.fieldBg};border-left:3px solid ${THEME.accent};border-radius:8px;padding:14px 16px;">
        <p style="margin:0;color:${THEME.text};font-size:13.5px;line-height:1.6;"><strong>Need to reschedule?</strong> Just reply to this email and we'll sort out a better time. I'll send the video call link shortly before we meet.</p>
      </div>
    </td></tr>
    <tr><td style="padding:0 32px 28px;">
      <p style="margin:0;color:${THEME.text};font-size:14px;">Best,<br><strong style="color:${THEME.accent};">Abdul Moiz</strong></p>
      <p style="margin:6px 0 0;color:${THEME.muted};font-size:12.5px;">Full-Stack Software Engineer &middot; <a href="mailto:moiz20920@gmail.com" style="color:${THEME.accent};text-decoration:none;">moiz20920@gmail.com</a></p>
    </td></tr>
    ${footerBlock()}
  `)
}

export async function sendBookingNotifications(input: BookCallInput): Promise<BookCallResult> {
  const { name, email, message, date, time, meetingType } = input
  const dateFormatted = input.dateFormatted || date

  const DISCORD_WEBHOOK_URL = process.env.DISCORD_WEBHOOK_URL
  const EMAIL_USER = process.env.EMAIL_USER
  const EMAIL_PASS = process.env.EMAIL_PASS

  if (!DISCORD_WEBHOOK_URL) {
    console.error("Discord webhook URL not configured")
    return { success: false, error: "Webhook not configured" }
  }

  if (!name || !email || !date || !time || !meetingType) {
    return { success: false, error: "Missing required fields" }
  }

  let icsContent: string
  let gcalLink: string
  try {
    icsContent = generateICS(name, email, date, time, meetingType, message || "")
    gcalLink = buildGoogleCalendarLink({ name, email, date, time, meetingType, message })
  } catch (err) {
    return { success: false, error: err instanceof Error ? err.message : "Invalid date/time" }
  }

  const discordPayload = {
    embeds: [
      {
        title: "📅 New Call Booking",
        color: 0x22c55e,
        fields: [
          { name: "👤 Name", value: name, inline: true },
          { name: "📧 Email", value: email, inline: true },
          { name: "🎯 Meeting Type", value: meetingType, inline: true },
          { name: "📅 Date", value: dateFormatted, inline: true },
          { name: "🕐 Time", value: time, inline: true },
          { name: "💬 Message", value: message || "No message provided", inline: false },
          { name: "🔗 Add to Google Calendar", value: gcalLink, inline: false },
        ],
        timestamp: new Date().toISOString(),
        footer: { text: "Portfolio Call Booking System" },
      },
    ],
  }

  const discordResponse = await fetch(DISCORD_WEBHOOK_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(discordPayload),
  })

  if (!discordResponse.ok) {
    return { success: false, error: "Failed to send Discord notification" }
  }

  if (EMAIL_USER && EMAIL_PASS) {
    try {
      const transporter = nodemailer.createTransport({
        service: "Gmail",
        auth: { user: EMAIL_USER, pass: EMAIL_PASS },
      })

      const icsAttachment = {
        filename: "meeting.ics",
        content: icsContent,
        contentType: "text/calendar; charset=utf-8; method=REQUEST",
      }

      await transporter.sendMail({
        from: `"Abdul Moiz " <${EMAIL_USER}>`,
        to: "moiz20920@gmail.com",
        subject: `New Meeting Request: ${meetingType} - ${name} (${dateFormatted})`,
        html: adminEmailHtml({ name, email, meetingType, dateFormatted, time, message, gcalLink }),
        attachments: [icsAttachment],
      })

      await transporter.sendMail({
        from: `"Abdul Moiz" <${EMAIL_USER}>`,
        to: email,
        subject: `Meeting Confirmed: ${meetingType} - ${dateFormatted} at ${time}`,
        html: confirmationEmailHtml({ name, meetingType, dateFormatted, time, gcalLink }),
        attachments: [icsAttachment],
      })
    } catch (emailError) {
      console.error("Error sending calendar invites:", emailError)
      // Don't fail the whole booking if email delivery has an issue — Discord already has it.
    }
  }

  return { success: true }
}
