import { NextRequest, NextResponse } from 'next/server'

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const CHECKLIST_EMAIL_HTML = `
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Your UK Sponsored Job Checklist</title>
</head>
<body style="margin:0;padding:0;background:#0B1425;font-family:'DM Sans',system-ui,sans-serif;color:#F5EFE6;">
  <div style="max-width:560px;margin:0 auto;padding:40px 24px;">
    <h1 style="font-size:1.6rem;font-weight:600;color:#F5EFE6;margin:0 0 8px;">
      Your UK Sponsored Job Checklist
    </h1>
    <p style="color:#8899AA;font-size:0.9rem;margin:0 0 32px;">
      From Your Knowledge Buddy &mdash; here&rsquo;s what you asked for.
    </p>

    <div style="background:#0F1E35;border:1px solid rgba(232,160,32,0.2);border-radius:10px;padding:28px;">
      <p style="color:#E8A020;font-size:0.75rem;font-weight:600;letter-spacing:0.1em;text-transform:uppercase;margin:0 0 12px;">
        The 47 Companies
      </p>
      <ul style="list-style:none;padding:0;margin:0;display:flex;flex-direction:column;gap:10px;">
        <li style="color:#F5EFE6;font-size:0.9rem;">&rarr; Use the official UK Sponsor Licence Register at gov.uk/check-uk-visa</li>
        <li style="color:#F5EFE6;font-size:0.9rem;">&rarr; Filter by &ldquo;Skilled Worker&rdquo; route &mdash; active licences only</li>
        <li style="color:#F5EFE6;font-size:0.9rem;">&rarr; Focus on sectors: Health &amp; Social Care, IT, Finance, Engineering</li>
        <li style="color:#F5EFE6;font-size:0.9rem;">&rarr; Cross-reference with LinkedIn for current open roles</li>
        <li style="color:#F5EFE6;font-size:0.9rem;">&rarr; Look for &ldquo;Small Sponsor&rdquo; badge &mdash; less competition, higher response rate</li>
      </ul>
    </div>

    <p style="color:#8899AA;font-size:0.85rem;margin:28px 0 0;line-height:1.6;">
      Want to go deeper? Book a 45-minute session and we&rsquo;ll review your CV,
      map your visa route, and identify the 10 companies most likely to sponsor
      your specific profile.
    </p>

    <a href="https://topmate.io/knowledge_buddy"
       style="display:inline-block;margin-top:20px;padding:12px 24px;background:#E8A020;color:#0B1425;font-weight:600;font-size:0.9rem;border-radius:4px;text-decoration:none;">
      Book a Session &rarr;
    </a>

    <p style="color:#8899AA;font-size:0.75rem;margin:40px 0 0;border-top:1px solid rgba(255,255,255,0.06);padding-top:20px;">
      Your Knowledge Buddy &mdash; Not legal or immigration advice.<br />
      <a href="#" style="color:#8899AA;">Unsubscribe</a>
    </p>
  </div>
</body>
</html>
`

export async function POST(request: NextRequest) {
  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: 'Invalid request body' }, { status: 400 })
  }

  const email =
    typeof body === 'object' &&
    body !== null &&
    'email' in body &&
    typeof (body as Record<string, unknown>).email === 'string'
      ? ((body as Record<string, unknown>).email as string).trim()
      : ''

  if (!EMAIL_RE.test(email)) {
    return NextResponse.json({ error: 'Invalid email address' }, { status: 400 })
  }

  const apiKey = process.env.RESEND_API_KEY

  if (!apiKey) {
    // Development fallback — log and simulate success
    console.log(`[subscribe] RESEND_API_KEY not set. Would email: ${email}`)
    return NextResponse.json({ success: true })
  }

  try {
    const { Resend } = await import('resend')
    const resend = new Resend(apiKey)

    await resend.emails.send({
      from: 'Your Knowledge Buddy <hello@yourknowledgebuddy.com>',
      to: email,
      subject: 'Your UK Sponsored Job Checklist is here',
      html: CHECKLIST_EMAIL_HTML,
    })

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('[subscribe] Resend error:', err)
    return NextResponse.json(
      { error: 'Failed to send email. Please try again.' },
      { status: 500 }
    )
  }
}
