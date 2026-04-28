import { Resend } from "resend"
import ContactAdminEmail from "@/emails/contact-admin"
import ContactAutoReplyEmail from "@/emails/contact-auto-reply"
import { rateLimit } from "@/lib/rate-limit"

const resend = new Resend(process.env.RESEND_API_KEY as string)

export async function POST(req: Request) {
  try {
    const { name, email, subject, message } = await req.json()

    if (!name || !email || !message) {
      return Response.json(
        { error: "Name, email, and message are required" },
        { status: 400 },
      )
    }

    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      req.headers.get("x-real-ip") ||
      "unknown"

    const { allowed, remaining, resetAt } = await rateLimit(`${ip}:${email}`)

    if (!allowed) {
      const retryAfter = Math.ceil((resetAt - Date.now()) / 1000)
      return Response.json(
        {
          error: "Too many messages. Please try again later.",
          remaining,
          retryAfter,
        },
        {
          status: 429,
          headers: {
            "Retry-After": String(retryAfter),
            "X-RateLimit-Remaining": "0",
          },
        },
      )
    }

    const adminResult = await resend.emails.send({
      from: "Weirdsoft <noreply@weirdsoft.co.uk>",
      to: ["hello@weirdsoft.co.uk"],
      subject: `New enquiry from ${name}${subject ? ` — ${subject}` : ""}`,
      react: ContactAdminEmail({ name, email, subject, message }),
    })

    const autoReplyResult = await resend.emails.send({
      from: "Weirdsoft <noreply@weirdsoft.co.uk>",
      to: [email],
      subject: "We received your message — Weirdsoft",
      react: ContactAutoReplyEmail({ name }),
    })

    if (adminResult.error || autoReplyResult.error) {
      console.error("Resend error:", adminResult.error, autoReplyResult.error)
      return Response.json({ error: "Failed to send message" }, { status: 500 })
    }

    return Response.json({ success: true, remaining }, { status: 200 })
  } catch (error) {
    console.error("Contact form error:", error)
    return Response.json(
      { error: "Failed to send message. Please try again later." },
      { status: 500 },
    )
  }
}
