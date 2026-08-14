import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

/* ─── Brand colours (matches the live site) ────────────────────── */
const BG      = '#0b1120'   // deep navy background
const CARD    = '#111827'   // slightly lighter card surface
const GREEN   = '#4ade80'   // neon green accent
const GRAY    = '#94a3b8'   // slate-400 body text
const WHITE   = '#f1f5f9'   // slate-100 headings
const BORDER  = '#1e293b'   // slate-800 dividers

/* ─── Inline SVG logo (matches wordmark.tsx) ────────────────────── */
const LOGO_SVG = `
<svg width="200" height="40" viewBox="0 0 320 52" xmlns="http://www.w3.org/2000/svg" style="display:block;margin:0 auto;">
  <text x="0"   y="40" font-family="Arial,sans-serif" font-weight="800" font-size="42" letter-spacing="2" fill="#7b8a99">D</text>
  <text x="32"  y="40" font-family="Arial,sans-serif" font-weight="800" font-size="42" letter-spacing="2" fill="#7b8a99">E</text>
  <text x="63"  y="40" font-family="Arial,sans-serif" font-weight="800" font-size="42" letter-spacing="2" fill="#7b8a99">V</text>
  <line x1="80" y1="5" x2="90" y2="41" stroke="#4ade80" stroke-width="5" stroke-linecap="round"/>
  <text x="97"  y="40" font-family="Arial,sans-serif" font-weight="800" font-size="42" letter-spacing="2" fill="#7b8a99">I</text>
  <text x="110" y="40" font-family="Arial,sans-serif" font-weight="800" font-size="42" letter-spacing="2" fill="#7b8a99">Z</text>
  <text x="139" y="40" font-family="Arial,sans-serif" font-weight="800" font-size="42" letter-spacing="2" fill="#7b8a99">I</text>
  <circle cx="175" cy="23" r="18" fill="none" stroke="#4ade80" stroke-width="3"/>
  <circle cx="175" cy="23" r="4"  fill="#7b8a99"/>
  <line x1="175" y1="23" x2="175" y2="12" stroke="#7b8a99" stroke-width="1.5"/>
  <line x1="175" y1="23" x2="184" y2="28" stroke="#7b8a99" stroke-width="1.5"/>
  <line x1="175" y1="23" x2="166" y2="28" stroke="#7b8a99" stroke-width="1.5"/>
  <line x1="175" y1="23" x2="175" y2="34" stroke="#7b8a99" stroke-width="1.5"/>
  <line x1="175" y1="23" x2="184" y2="18" stroke="#7b8a99" stroke-width="1.5"/>
  <line x1="175" y1="23" x2="166" y2="18" stroke="#7b8a99" stroke-width="1.5"/>
  <text x="197" y="40" font-family="Arial,sans-serif" font-weight="800" font-size="42" letter-spacing="2" fill="#4ade80">N</text>
</svg>`.trim()

/* ─── Auto-reply email sent to the visitor ─────────────────────── */
function autoReplyHtml(name: string) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1"/>
  <title>We received your message — Devizion</title>
</head>
<body style="margin:0;padding:0;background:${BG};font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">

  <!-- Wrapper -->
  <table width="100%" cellpadding="0" cellspacing="0" style="background:${BG};padding:40px 16px;">
    <tr><td align="center">
      <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;">

        <!-- Logo header -->
        <tr>
          <td align="center" style="padding:40px 0 32px;">
            ${LOGO_SVG}
          </td>
        </tr>

        <!-- Card -->
        <tr>
          <td style="background:${CARD};border:1px solid ${BORDER};border-radius:16px;padding:48px 48px 40px;mso-padding-alt:48px 48px 40px;">

            <!-- Green top bar -->
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="padding-bottom:32px;">
                  <div style="width:48px;height:4px;background:${GREEN};border-radius:2px;"></div>
                </td>
              </tr>
            </table>

            <!-- Greeting -->
            <p style="margin:0 0 8px;font-size:13px;letter-spacing:3px;text-transform:uppercase;color:${GREEN};font-weight:600;">Message Received</p>
            <h1 style="margin:0 0 24px;font-size:28px;font-weight:700;color:${WHITE};line-height:1.3;">
              Hey ${name}, we're on it.
            </h1>
            <p style="margin:0 0 20px;font-size:16px;line-height:1.7;color:${GRAY};">
              Thank you for reaching out to <strong style="color:${WHITE};">Devizion</strong>. We've received your message and our team will review your website within <strong style="color:${WHITE};">one business day</strong>.
            </p>
            <p style="margin:0 0 32px;font-size:16px;line-height:1.7;color:${GRAY};">
              You'll hear back from us with your free security scan findings and a clear action plan — no fluff, just results.
            </p>

            <!-- What to expect box -->
            <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:36px;">
              <tr>
                <td style="background:${BG};border:1px solid ${BORDER};border-left:3px solid ${GREEN};border-radius:8px;padding:20px 24px;">
                  <p style="margin:0 0 12px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:${GREEN};font-weight:600;">What happens next</p>
                  <table cellpadding="0" cellspacing="0">
                    <tr>
                      <td style="padding:5px 0;font-size:15px;color:${GRAY};">
                        <span style="color:${GREEN};margin-right:10px;">→</span> We scan your site for vulnerabilities
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:5px 0;font-size:15px;color:${GRAY};">
                        <span style="color:${GREEN};margin-right:10px;">→</span> We prepare a clear findings report
                      </td>
                    </tr>
                    <tr>
                      <td style="padding:5px 0;font-size:15px;color:${GRAY};">
                        <span style="color:${GREEN};margin-right:10px;">→</span> We send it to you — free, no strings attached
                      </td>
                    </tr>
                  </table>
                </td>
              </tr>
            </table>

            <!-- CTA button -->
            <table cellpadding="0" cellspacing="0" style="margin-bottom:40px;">
              <tr>
                <td align="center" style="background:${GREEN};border-radius:10px;">
                  <a href="https://devizion-safe.vercel.app" style="display:inline-block;padding:14px 36px;font-size:15px;font-weight:700;color:#0b1120;text-decoration:none;letter-spacing:0.5px;">
                    Visit Our Website
                  </a>
                </td>
              </tr>
            </table>

            <!-- Divider -->
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr><td style="border-top:1px solid ${BORDER};padding-top:32px;">
                <p style="margin:0;font-size:14px;color:${GRAY};line-height:1.6;">
                  Have an urgent question? Reply directly to this email and we'll get back to you as soon as possible.
                </p>
              </td></tr>
            </table>

          </td>
        </tr>

        <!-- Footer -->
        <tr>
          <td align="center" style="padding:28px 0 0;">
            <p style="margin:0 0 6px;font-size:13px;color:#475569;">
              © ${new Date().getFullYear()} Devizion. All rights reserved.
            </p>
            <p style="margin:0;font-size:12px;color:#334155;">
              IT Security &amp; Digital Solutions
            </p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>

</body>
</html>`
}

/* ─── Internal notification sent to the team ───────────────────── */
function teamNotifyHtml(name: string, email: string, website: string, message: string) {
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="UTF-8"/><title>New Lead — ${name}</title></head>
<body style="margin:0;padding:0;background:${BG};font-family:'Helvetica Neue',Helvetica,Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:${BG};padding:40px 16px;">
    <tr><td align="center">
      <table width="560" cellpadding="0" cellspacing="0" style="max-width:560px;width:100%;background:${CARD};border:1px solid ${BORDER};border-radius:12px;padding:36px;">
        <tr><td>
          <p style="margin:0 0 4px;font-size:12px;letter-spacing:2px;text-transform:uppercase;color:${GREEN};">New Submission</p>
          <h2 style="margin:0 0 28px;font-size:22px;color:${WHITE};">Contact Form Lead</h2>
          <table width="100%" cellpadding="10" cellspacing="0" style="border-collapse:collapse;font-size:15px;">
            <tr style="border-bottom:1px solid ${BORDER};">
              <td style="color:${GRAY};width:110px;">Name</td>
              <td style="color:${WHITE};">${name}</td>
            </tr>
            <tr style="border-bottom:1px solid ${BORDER};">
              <td style="color:${GRAY};">Email</td>
              <td><a href="mailto:${email}" style="color:${GREEN};">${email}</a></td>
            </tr>
            <tr style="border-bottom:1px solid ${BORDER};">
              <td style="color:${GRAY};">Website</td>
              <td><a href="${website}" style="color:${GREEN};">${website}</a></td>
            </tr>
            <tr>
              <td style="color:${GRAY};vertical-align:top;">Message</td>
              <td style="color:${WHITE};">${message || '—'}</td>
            </tr>
          </table>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`
}

/* ─── API route ─────────────────────────────────────────────────── */
export async function POST(req: NextRequest) {
  const { name, website, email, message } = await req.json()

  if (!name || !website || !email) {
    return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
  }

  const transporter = nodemailer.createTransport({
    host: 'mail.privateemail.com',
    port: 587,
    secure: false,
    auth: {
      user: process.env.SMTP_USER,
      pass: process.env.SMTP_PASS,
    },
  })

  await Promise.all([
    // 1. Notify the team
    transporter.sendMail({
      from: `"Devizion Website" <${process.env.SMTP_USER}>`,
      to: process.env.SMTP_USER,
      replyTo: email,
      subject: `🔔 New lead: ${name} — ${website}`,
      html: teamNotifyHtml(name, email, website, message),
    }),
    // 2. Auto-reply to the visitor
    transporter.sendMail({
      from: `"Devizion" <${process.env.SMTP_USER}>`,
      to: email,
      subject: `We received your message, ${name} — Devizion`,
      html: autoReplyHtml(name),
    }),
  ])

  return NextResponse.json({ ok: true })
}
