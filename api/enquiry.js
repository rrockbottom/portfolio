/**
 * Vercel serverless function for the project enquiry form.
 *
 * Required environment variables (set in Vercel → Project → Settings → Environment Variables):
 *   RESEND_API_KEY   – Resend API key
 *   ENQUIRY_TO       – inbox that receives enquiries
 *   ENQUIRY_FROM     – verified sender, e.g. "ROCKBOTTOM <enquiries@yourdomain.com>"
 *
 * No secrets are exposed to the frontend. If these are missing, the endpoint
 * returns 503 and the UI offers an honest copy/manual-send fallback.
 */

const WINDOW_MS = 60 * 60 * 1000
const MAX_PER_WINDOW = 5
const hits = new Map()

function rateLimited(ip) {
  const now = Date.now()
  const recent = (hits.get(ip) || []).filter((time) => now - time < WINDOW_MS)
  recent.push(now)
  hits.set(ip, recent)
  return recent.length > MAX_PER_WINDOW
}

function escapeHtml(value) {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#039;')
}

const clean = (value, max = 500) =>
  typeof value === 'string' ? value.trim().slice(0, max) : ''

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST')
    return res.status(405).json({ ok: false, error: 'Method not allowed.' })
  }

  const body = req.body || {}
  const ip =
    (req.headers['x-forwarded-for'] || '').toString().split(',')[0].trim() ||
    req.socket?.remoteAddress ||
    'unknown'

  if (rateLimited(ip)) {
    return res.status(429).json({ ok: false, error: 'Too many requests. Please try again later.' })
  }

  // Honeypot: silently accept bot submissions without sending mail.
  if (clean(body.website, 200)) {
    return res.status(200).json({ ok: true })
  }

  const startedAt = Number(body.startedAt)
  if (Number.isFinite(startedAt) && Date.now() - startedAt < 1500) {
    return res.status(400).json({ ok: false, error: 'Please take a moment to review your enquiry.' })
  }

  const name = clean(body.name, 80)
  const email = clean(body.email, 120)
  const phone = clean(body.phone, 24)
  const company = clean(body.company, 100)
  const service = clean(body.service, 60)
  const budget = clean(body.budget, 40)
  const message = clean(body.message, 2000)

  if (name.length < 2) {
    return res.status(400).json({ ok: false, error: 'Please provide your name.' })
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    return res.status(400).json({ ok: false, error: 'Please provide a valid email address.' })
  }
  if (!service) {
    return res.status(400).json({ ok: false, error: 'Please select a service.' })
  }
  if (message.length < 20) {
    return res.status(400).json({ ok: false, error: 'Please provide a little more project detail.' })
  }

  const apiKey = process.env.RESEND_API_KEY
  const to = process.env.ENQUIRY_TO
  const from = process.env.ENQUIRY_FROM
  if (!apiKey || !to || !from) {
    return res.status(503).json({
      ok: false,
      error: 'Email delivery is not configured yet.',
    })
  }

  const subject = `New enquiry — ${service} — ${name}`
  const text = [
    'New project enquiry — ROCKBOTTOM',
    '',
    `Name: ${name}`,
    `Email: ${email}`,
    `Phone / WhatsApp: ${phone || 'Not provided'}`,
    `Company / Project: ${company || 'Not provided'}`,
    `Service: ${service}`,
    `Budget: ${budget || 'Not specified'}`,
    '',
    message,
  ].join('\n')

  const html = `
    <div style="font-family:Inter,Arial,sans-serif;color:#1a1a1a;line-height:1.6">
      <h2 style="margin:0 0 16px">New project enquiry</h2>
      <table cellpadding="0" cellspacing="0" style="border-collapse:collapse">
        <tr><td style="padding:4px 16px 4px 0;color:#666">Name</td><td>${escapeHtml(name)}</td></tr>
        <tr><td style="padding:4px 16px 4px 0;color:#666">Email</td><td>${escapeHtml(email)}</td></tr>
        <tr><td style="padding:4px 16px 4px 0;color:#666">Phone</td><td>${escapeHtml(phone || 'Not provided')}</td></tr>
        <tr><td style="padding:4px 16px 4px 0;color:#666">Company</td><td>${escapeHtml(company || 'Not provided')}</td></tr>
        <tr><td style="padding:4px 16px 4px 0;color:#666">Service</td><td>${escapeHtml(service)}</td></tr>
        <tr><td style="padding:4px 16px 4px 0;color:#666">Budget</td><td>${escapeHtml(budget || 'Not specified')}</td></tr>
      </table>
      <h3 style="margin:24px 0 8px">Project description</h3>
      <p style="white-space:pre-wrap;margin:0">${escapeHtml(message)}</p>
    </div>
  `

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: to.split(',').map((value) => value.trim()),
        reply_to: email,
        subject,
        text,
        html,
      }),
    })

    if (!response.ok) {
      return res.status(502).json({
        ok: false,
        error: 'The email service could not deliver the enquiry. Please try again.',
      })
    }

    return res.status(200).json({ ok: true })
  } catch {
    return res.status(502).json({
      ok: false,
      error: 'The email service is unavailable. Please try again shortly.',
    })
  }
}
