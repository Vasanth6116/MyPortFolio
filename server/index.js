import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import { Resend } from 'resend'

dotenv.config()

const app = express()
const PORT = process.env.PORT || 5000
const RECIPIENT_EMAIL = process.env.CONTACT_RECIPIENT_EMAIL || 'vasanthjayaraman6@gmail.com'

app.use(cors())
app.use(express.json({ limit: '20kb' }))

const rateLimitMap = new Map()
const RATE_LIMIT_WINDOW_MS = 60_000
const MAX_REQUESTS_PER_WINDOW = 5

function isRateLimited(ip) {
  const now = Date.now()
  const record = rateLimitMap.get(ip) || { count: 0, start: now }
  if (now - record.start > RATE_LIMIT_WINDOW_MS) {
    rateLimitMap.set(ip, { count: 1, start: now })
    return false
  }
  record.count += 1
  rateLimitMap.set(ip, record)
  return record.count > MAX_REQUESTS_PER_WINDOW
}

app.post('/api/contact', async (req, res) => {
  try {
    const clientIp = req.ip || 'unknown'
    if (isRateLimited(clientIp)) {
      return res.status(429).json({ error: 'Too many requests. Please try again in a minute.' })
    }

    const { name, email, subject, message, website } = req.body || {}

    // Honeypot check
    if (website) {
      return res.status(200).json({ message: 'Message received.' })
    }

    if (!name || !email || !subject || !message) {
      return res.status(400).json({ error: 'All fields are required.' })
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(String(email).trim())) {
      return res.status(400).json({ error: 'Please provide a valid email address.' })
    }

    const apiKey = process.env.RESEND_API_KEY
    if (!apiKey) {
      return res.status(503).json({
        error:
          'Email service is not configured yet. Add RESEND_API_KEY to your .env file to enable live delivery.',
      })
    }

    const resend = new Resend(apiKey)
    const fromAddress = process.env.RESEND_FROM_EMAIL || 'Portfolio Contact <onboarding@resend.dev>'

    const { error } = await resend.emails.send({
      from: fromAddress,
      to: [RECIPIENT_EMAIL],
      replyTo: String(email).trim(),
      subject: `[Portfolio] ${String(subject).trim()}`,
      text: `Name: ${String(name).trim()}\nEmail: ${String(email).trim()}\n\n${String(message).trim()}`,
    })

    if (error) {
      return res.status(502).json({ error: 'Failed to deliver email. Please try again later.' })
    }

    return res.status(200).json({ message: 'Your message has been sent successfully!' })
  } catch {
    return res.status(500).json({ error: 'Unexpected server error.' })
  }
})

app.listen(PORT, () => {
  console.log(`Contact API server listening on http://localhost:${PORT}`)
})
