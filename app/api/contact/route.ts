import { NextRequest, NextResponse } from 'next/server'
import nodemailer from 'nodemailer'

/*
  Palette lifted straight from app/globals.css so the emails read as the
  same product as the site: white surfaces, slate type, logo green CTA.
*/
const WHITE   = '#ffffff'
const CANVAS  = '#f8fafc' // slate-50  — page background
const BORDER  = '#e2e8f0' // slate-200 — hairlines
const INK     = '#0f172a' // slate-900 — headings
const BODY    = '#475569' // slate-600 — paragraphs
const MUTED   = '#64748b' // slate-500 — eyebrow + footer
const GREEN   = '#4ef371' // brand     — CTA fill
const GREEN_I = '#0a9d55' // brand-ink — legible green for small marks

const SITE = 'https://devizion.co'
const LOGO = `${SITE}/devizion-logo-email.png`

const FONT =
  "'Inter',-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif"

const esc = (s: string) =>
  String(s).replace(/[<>&"]/g, (c) =>
    ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', '"': '&quot;' })[c] as string,
  )

/*
  Shared shell. Table-based with inline styles because Outlook renders
  through Word and drops <style> blocks and modern layout.
*/
function shell(preheader: string, inner: string) {
  return `<!DOCTYPE html PUBLIC "-//W3C//DTD XHTML 1.0 Transitional//EN" "http://www.w3.org/TR/xhtml1/DTD/xhtml1-transitional.dtd">
<html xmlns="http://www.w3.org/1999/xhtml">
<head>
<meta http-equiv="Content-Type" content="text/html; charset=UTF-8"/>
<meta name="viewport" content="width=device-width,initial-scale=1"/>
<meta name="x-apple-disable-message-reformatting"/>
<title>Devizion</title>
</head>
<body style="margin:0;padding:0;background:${CANVAS};-webkit-text-size-adjust:100%;">

<div style="display:none;max-height:0;overflow:hidden;opacity:0;">${esc(preheader)}</div>

<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${CANVAS}" style="background:${CANVAS};">
  <tr>
    <td align="center" style="padding:40px 16px;">

      <table role="presentation" width="600" cellpadding="0" cellspacing="0" border="0" style="width:600px;max-width:600px;">

        ${inner}

        <tr>
          <td align="center" style="padding:28px 8px 0;">
            <p style="margin:0 0 6px;font-family:${FONT};font-size:12px;line-height:1.6;color:${MUTED};">
              &copy; ${new Date().getFullYear()} Devizion. All rights reserved.
            </p>
            <p style="margin:0;font-family:${FONT};font-size:12px;line-height:1.6;color:#94a3b8;">
              Security audits &middot; Website fix-ups &middot; Mobile MVPs
            </p>
          </td>
        </tr>

      </table>

    </td>
  </tr>
</table>

</body>
</html>`
}

/*
  Card header. The logo artwork ships on white, so it lives inside the white
  card where the backdrop matches seamlessly.
*/
function cardHeader() {
  return `
<tr>
  <td bgcolor="${WHITE}" align="center" style="background:${WHITE};border:1px solid ${BORDER};border-bottom:0;border-radius:14px 14px 0 0;padding:34px 44px 26px;">
    <img src="${LOGO}" width="176" alt="Devizion" style="display:block;width:176px;max-width:176px;height:auto;border:0;outline:none;"/>
  </td>
</tr>`
}

/* Eyebrow: green dot + uppercase label, same motif as the hero section. */
function eyebrow(label: string) {
  return `
<table role="presentation" cellpadding="0" cellspacing="0" border="0">
  <tr>
    <td style="padding-right:9px;">
      <div style="width:7px;height:7px;background:${GREEN_I};border-radius:7px;font-size:0;line-height:0;">&nbsp;</div>
    </td>
    <td style="font-family:${FONT};font-size:11px;font-weight:600;letter-spacing:2.5px;text-transform:uppercase;color:${MUTED};">
      ${esc(label)}
    </td>
  </tr>
</table>`
}

/* ─────────── Auto-reply to the visitor ─────────── */
function autoReplyHtml(name: string, website: string) {
  const steps = [
    'Our team runs a full scan across performance, mobile usability, and security.',
    'We prepare a concise report with clear findings and business impact.',
    'You receive practical, prioritized fixes you can implement immediately.',
  ]

  const stepRows = steps
    .map(
      (step, i) => `
        <tr>
          <td valign="top" style="padding:0 12px 14px 0;">
            <div style="width:22px;height:22px;background:${GREEN};border-radius:22px;font-family:${FONT};font-size:11px;font-weight:700;color:${INK};text-align:center;line-height:22px;">${i + 1}</div>
          </td>
          <td valign="top" style="padding:1px 0 14px;font-family:${FONT};font-size:15px;line-height:1.55;color:${BODY};">
            ${esc(step)}
          </td>
        </tr>`,
    )
    .join('')

  const inner = `
${cardHeader()}
<tr>
  <td bgcolor="${WHITE}" style="background:${WHITE};border:1px solid ${BORDER};border-top:0;border-radius:0 0 14px 14px;padding:8px 44px 40px;">

    <div style="border-top:1px solid ${BORDER};padding-top:32px;">

    ${eyebrow('Free quick security scan')}

    <h1 style="margin:18px 0 0;font-family:${FONT};font-size:29px;line-height:1.25;font-weight:700;color:${INK};letter-spacing:-0.5px;">
      Thank you, ${esc(name)}. Your request is confirmed<span style="color:${GREEN_I};">.</span>
    </h1>

    <p style="margin:18px 0 0;font-family:${FONT};font-size:16px;line-height:1.7;color:${BODY};">
      We have received your request and queued a scan for
      <a href="${esc(website)}" style="color:${GREEN_I};text-decoration:none;font-weight:600;">${esc(website)}</a>.
      You can expect your report within <strong style="color:${INK};font-weight:600;">one business day</strong>.
    </p>

    <p style="margin:14px 0 0;font-family:${FONT};font-size:15px;line-height:1.7;color:${BODY};">
      After we send your report, we will arrange a short meeting to discuss the findings,
      answer your questions, and recommend the best next steps for your business.
    </p>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:30px 0 0;">
      <tr>
        <td bgcolor="${CANVAS}" style="background:${CANVAS};border:1px solid ${BORDER};border-radius:12px;padding:24px 26px 12px;">
          <p style="margin:0 0 18px;font-family:${FONT};font-size:11px;font-weight:600;letter-spacing:2px;text-transform:uppercase;color:${MUTED};">
            What happens next
          </p>
          <table role="presentation" cellpadding="0" cellspacing="0" border="0">
            ${stepRows}
          </table>
        </td>
      </tr>
    </table>

    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:32px 0 0;">
      <tr>
        <td bgcolor="${GREEN}" style="background:${GREEN};border-radius:10px;">
          <a href="${SITE}" style="display:inline-block;padding:15px 34px;font-family:${FONT};font-size:15px;font-weight:600;color:${INK};text-decoration:none;">
            Visit Devizion
          </a>
        </td>
      </tr>
    </table>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin:36px 0 0;">
      <tr>
        <td style="border-top:1px solid ${BORDER};padding-top:24px;font-family:${FONT};font-size:14px;line-height:1.65;color:${MUTED};">
          If anything is urgent or you would like us to focus on a specific issue,
          simply reply to this email and we will include it in the report and meeting agenda.
        </td>
      </tr>
    </table>

    </div>

  </td>
</tr>`

  return shell(
    `Thanks ${name} - your scan is confirmed and we will schedule a review meeting.`,
    inner,
  )
}

/* ─────────── Internal notification to the team ─────────── */
function teamNotifyHtml(
  name: string,
  email: string,
  website: string,
  message: string,
) {
  const row = (label: string, value: string, last = false) => `
    <tr>
      <td valign="top" style="width:96px;padding:13px 0;${last ? '' : `border-bottom:1px solid ${BORDER};`}font-family:${FONT};font-size:13px;color:${MUTED};">
        ${esc(label)}
      </td>
      <td valign="top" style="padding:13px 0;${last ? '' : `border-bottom:1px solid ${BORDER};`}font-family:${FONT};font-size:15px;line-height:1.6;color:${INK};">
        ${value}
      </td>
    </tr>`

  const inner = `
${cardHeader()}
<tr>
  <td bgcolor="${WHITE}" style="background:${WHITE};border:1px solid ${BORDER};border-top:0;border-radius:0 0 14px 14px;padding:8px 44px 40px;">

    <div style="border-top:1px solid ${BORDER};padding-top:30px;">

    ${eyebrow('New submission')}

    <h1 style="margin:18px 0 26px;font-family:${FONT};font-size:25px;line-height:1.3;font-weight:700;color:${INK};letter-spacing:-0.4px;">
      New lead from ${esc(name)}
    </h1>

    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0">
      ${row('Name', esc(name))}
      ${row('Email', `<a href="mailto:${esc(email)}" style="color:${GREEN_I};text-decoration:none;font-weight:600;">${esc(email)}</a>`)}
      ${row('Website', `<a href="${esc(website)}" style="color:${GREEN_I};text-decoration:none;font-weight:600;">${esc(website)}</a>`)}
      ${row('Message', message ? esc(message).replace(/\n/g, '<br/>') : '<span style="color:#94a3b8;">No message provided</span>', true)}
    </table>

    <table role="presentation" cellpadding="0" cellspacing="0" border="0" style="margin:30px 0 0;">
      <tr>
        <td bgcolor="${GREEN}" style="background:${GREEN};border-radius:10px;">
          <a href="mailto:${esc(email)}" style="display:inline-block;padding:14px 30px;font-family:${FONT};font-size:15px;font-weight:600;color:${INK};text-decoration:none;">
            Reply to ${esc(name)}
          </a>
        </td>
      </tr>
    </table>

    </div>

  </td>
</tr>`

  return shell(`${name} — ${website}`, inner)
}

export async function POST(req: NextRequest) {
  try {
    let body: unknown
    try {
      body = await req.json()
    } catch {
      return NextResponse.json({ error: 'Invalid JSON body' }, { status: 400 })
    }

    const { name, website, email, message } = (body ?? {}) as {
      name?: string
      website?: string
      email?: string
      message?: string
    }

    if (!name || !website || !email) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 })
    }

    const smtpUser = process.env.SMTP_USER
    const smtpPass = process.env.SMTP_PASS

    if (!smtpUser || !smtpPass) {
      console.error('[contact] Missing SMTP_USER or SMTP_PASS environment variables')
      return NextResponse.json(
        { error: 'Email service is not configured. Missing SMTP credentials.' },
        { status: 500 },
      )
    }

    // PrivateEmail: prefer 465/SSL (587/STARTTLS can be flaky on serverless).
    const transporter = nodemailer.createTransport({
      host: 'mail.privateemail.com',
      port: 465,
      secure: true,
      auth: {
        user: smtpUser,
        pass: smtpPass,
      },
    })

    // Team notification first — never lose a lead if auto-reply fails.
    try {
      await transporter.sendMail({
        from: `"Devizion Website" <${smtpUser}>`,
        to: smtpUser,
        replyTo: email,
        subject: `New lead: ${name} — ${website}`,
        html: teamNotifyHtml(name, email, website, message ?? ''),
      })
    } catch (err) {
      console.error('[contact] Team notification failed:', err)
      const detail = err instanceof Error ? err.message : 'SMTP send failed'
      return NextResponse.json(
        { error: `Failed to send notification email: ${detail}` },
        { status: 500 },
      )
    }

    try {
      await transporter.sendMail({
        from: `"Devizion" <${smtpUser}>`,
        to: email,
        subject: `Scan confirmed - we will schedule a meeting to discuss your report`,
        html: autoReplyHtml(name, website),
      })
    } catch (err) {
      // Lead already delivered to the team; do not fail the form.
      console.error('[contact] Auto-reply failed (form still succeeds):', err)
    }

    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('[contact] Unexpected error:', err)
    const detail = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json(
      { error: `Contact form failed: ${detail}` },
      { status: 500 },
    )
  }
}
