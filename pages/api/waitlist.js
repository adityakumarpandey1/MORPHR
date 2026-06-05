// In production, connect this to a database or email service like Resend/Mailchimp
const waitlist = []

export default function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { email, plan } = req.body
  if (!email || !email.includes('@')) return res.status(400).json({ error: 'Valid email required' })

  if (waitlist.find(e => e.email === email)) {
    return res.status(200).json({ message: "You're already on the waitlist!", position: waitlist.findIndex(e => e.email === email) + 1 })
  }

  waitlist.push({ email, plan: plan || 'pro', joinedAt: new Date().toISOString() })
  return res.status(200).json({ message: "You're on the list!", position: waitlist.length })
}
