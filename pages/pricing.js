import Head from 'next/head'
import Link from 'next/link'
import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const PLANS = [
  {
    name: 'FREE',
    price: '$0',
    period: 'forever',
    desc: 'For builders who want to explore',
    features: [
      '20 personalization sessions/mo',
      '4 persona types',
      'Before/after diff view',
      'HTML download',
      'Basic analytics',
      '1 URL at a time',
    ],
    cta: 'Start Free',
    href: '/app',
    highlight: false,
  },
  {
    name: 'PRO',
    price: '$29',
    period: '/month',
    desc: 'For startups serious about conversion',
    features: [
      '500 sessions/month',
      'All 4 persona types',
      'JS embed snippet',
      'Multi-persona side-by-side',
      'Advanced analytics + exports',
      'Priority queue',
      'API access (1000 req/mo)',
      'Email support',
    ],
    cta: 'Join Waitlist',
    href: '#waitlist',
    highlight: true,
  },
  {
    name: 'TEAM',
    price: '$99',
    period: '/month',
    desc: 'For growth teams at scale',
    features: [
      'Unlimited sessions',
      'Custom persona builder',
      'Full REST API (unlimited)',
      'Team workspace (5 seats)',
      'Webhook integrations',
      'White-label exports',
      'SLA + dedicated support',
      'Custom model fine-tuning',
    ],
    cta: 'Contact Sales',
    href: 'mailto:hello@morphr.app',
    highlight: false,
  },
]

export default function Pricing() {
  const [email, setEmail] = useState('')
  const [plan, setPlan] = useState('pro')
  const [submitted, setSubmitted] = useState(false)
  const [loading, setLoading] = useState(false)

  const joinWaitlist = async () => {
    if (!email || !email.includes('@')) return
    setLoading(true)
    try {
      const res = await fetch('/api/waitlist', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, plan }),
      })
      const data = await res.json()
      if (data.message) setSubmitted(true)
    } catch (e) { }
    setLoading(false)
  }

  return (
    <>
      <Head><title>Morphr — Pricing</title></Head>
      <div className="noise min-h-screen">
        <Navbar />
        <div className="pt-20 max-w-7xl mx-auto px-6">

          {/* Header */}
          <div className="py-20 text-center">
            <span className="tag tag-paper mb-6 inline-block">PRICING</span>
            <h1 className="font-display text-paper mb-6" style={{ fontSize: 'clamp(3.5rem, 9vw, 8rem)', letterSpacing: '-0.02em', lineHeight: 0.9 }}>
              SIMPLE.<br /><span style={{ color: 'var(--accent)' }}>HONEST.</span><br />PRICING.
            </h1>
            <p className="font-mono text-sm max-w-md mx-auto" style={{ color: 'var(--muted)' }}>
              No hidden fees. No surprise overages. Cancel anytime.
            </p>
          </div>

          {/* Plans */}
          <div className="grid md:grid-cols-3 gap-px mb-20" style={{ background: 'rgba(245,240,232,0.08)' }}>
            {PLANS.map(plan => (
              <div
                key={plan.name}
                className="p-8 flex flex-col"
                style={{
                  background: plan.highlight ? 'rgba(255,61,0,0.04)' : 'var(--ink)',
                  border: plan.highlight ? '1px solid rgba(255,61,0,0.3)' : 'none',
                  position: 'relative',
                }}
              >
                {plan.highlight && (
                  <div style={{ position: 'absolute', top: '-1px', left: '50%', transform: 'translateX(-50%)' }}>
                    <span className="tag tag-accent" style={{ background: 'var(--ink)' }}>MOST POPULAR</span>
                  </div>
                )}

                <div className="mb-8">
                  <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>{plan.name}</p>
                  <div className="flex items-end gap-2 mb-3">
                    <span className="font-display" style={{ fontSize: '4rem', color: plan.highlight ? 'var(--accent)' : 'var(--paper)', lineHeight: 1 }}>{plan.price}</span>
                    <span className="font-mono text-xs pb-2" style={{ color: 'var(--muted)' }}>{plan.period}</span>
                  </div>
                  <p className="font-mono text-xs" style={{ color: 'var(--muted)' }}>{plan.desc}</p>
                </div>

                <div className="space-y-3 mb-10 flex-1">
                  {plan.features.map(f => (
                    <div key={f} className="flex items-start gap-2">
                      <span style={{ color: 'var(--accent)', fontSize: '0.7rem', marginTop: '2px' }}>✓</span>
                      <span className="font-mono text-xs" style={{ color: 'var(--paper)' }}>{f}</span>
                    </div>
                  ))}
                </div>

                <Link
                  href={plan.href}
                  className={`${plan.highlight ? 'btn-primary' : 'btn-secondary'} w-full justify-center no-underline`}
                >
                  {plan.cta} →
                </Link>
              </div>
            ))}
          </div>

          {/* Waitlist */}
          <div id="waitlist" className="py-20 border-t border-brutal-sm">
            <div className="max-w-lg mx-auto text-center">
              <span className="tag tag-accent mb-6 inline-block">EARLY ACCESS</span>
              <h2 className="font-display text-paper mb-4" style={{ fontSize: '3rem', letterSpacing: '-0.02em', lineHeight: 1 }}>
                JOIN THE<br />WAITLIST
              </h2>
              <p className="font-mono text-xs mb-8" style={{ color: 'var(--muted)' }}>
                Pro plan launches soon. Join now and get 3 months free.
              </p>

              {submitted ? (
                <div className="card-accent p-6">
                  <p className="font-display text-3xl mb-2" style={{ color: 'var(--accent)' }}>You're in.</p>
                  <p className="font-mono text-xs" style={{ color: 'var(--muted)' }}>We'll email you when Pro launches. Expect early access pricing.</p>
                </div>
              ) : (
                <div className="space-y-3">
                  <input
                    className="input-brutal text-center"
                    placeholder="your@email.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    onKeyDown={e => e.key === 'Enter' && joinWaitlist()}
                  />
                  <div className="flex gap-2 justify-center">
                    {['pro', 'team'].map(p => (
                      <button
                        key={p}
                        onClick={() => setPlan(p)}
                        className="btn-ghost"
                        style={{ color: plan === p ? 'var(--accent)' : 'var(--muted)', borderColor: plan === p ? 'var(--accent)' : 'rgba(245,240,232,0.1)' }}
                      >
                        {p.toUpperCase()}
                      </button>
                    ))}
                  </div>
                  <button
                    onClick={joinWaitlist}
                    disabled={loading}
                    className="btn-primary w-full justify-center"
                  >
                    {loading ? 'Joining...' : `Join ${plan.toUpperCase()} Waitlist →`}
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* FAQ */}
          <div className="py-20 border-t border-brutal-sm mb-8">
            <h2 className="font-display text-paper mb-12" style={{ fontSize: '3rem', letterSpacing: '-0.02em' }}>FAQ</h2>
            <div className="grid md:grid-cols-2 gap-8">
              {[
                { q: 'Does it work on any website?', a: 'Any publicly accessible page works — Shopify, Webflow, WordPress, custom HTML. Pages behind login walls or heavy SPA frameworks may have limited support.' },
                { q: 'What AI model powers it?', a: 'Llama 3.3 70B via Groq API — ultra-fast inference with sub-second response times. You need your own GROQ_API_KEY from console.groq.com to run locally.' },
                { q: 'How does persona auto-detection work?', a: 'Morphr reads the referrer URL and UTM parameters when a visitor lands. GitHub → Developer, LinkedIn → Founder, Crunchbase → Investor, Meta Ads → Marketer. No manual selection needed.' },
                { q: 'Is my landing page data stored?', a: 'No. Pages are fetched and processed in-memory per request. Nothing is stored beyond your session analytics in the dashboard.' },
                { q: 'Can I use my own API key?', a: 'Yes. Add GROQ_API_KEY to your .env.local file and Morphr uses your Groq quota directly. Free tier gives 14,400 requests/day.' },
                { q: 'What is the JS embed (Pro)?', a: 'A single <script> tag on your live site. Morphr detects the visitor persona server-side from referrer/UTM and rewrites the page before it renders — zero layout shift.' },
              ].map(f => (
                <div key={f.q} style={{ borderLeft: '2px solid rgba(245,240,232,0.1)', paddingLeft: '1.5rem' }}>
                  <p className="font-mono text-sm font-medium mb-2" style={{ color: 'var(--paper)' }}>{f.q}</p>
                  <p className="font-mono text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>{f.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
        <Footer />
      </div>
    </>
  )
}