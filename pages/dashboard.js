import Head from 'next/head'
import Link from 'next/link'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const RECENT = [
  { url: 'stripe.com/payments', persona: 'developer', lift: '+18%', time: '2 min ago' },
  { url: 'notion.so', persona: 'founder', lift: '+22%', time: '1 hr ago' },
  { url: 'linear.app', persona: 'investor', lift: '+31%', time: '3 hr ago' },
  { url: 'vercel.com', persona: 'developer', lift: '+12%', time: 'Yesterday' },
]

const PERSONA_C = {
  developer: '#6699ff',
  founder: '#ff7755',
  investor: '#ffcc44',
  marketer: '#44dd88',
}

export default function Dashboard() {
  return (
    <>
      <Head><title>Morphr — Dashboard</title></Head>
      <div className="noise min-h-screen">
        <Navbar />
        <div className="pt-20 max-w-7xl mx-auto px-6">

          {/* Header */}
          <div className="py-12 border-b border-brutal-sm flex items-end justify-between">
            <div>
              <span className="tag tag-paper mb-3 inline-block">DASHBOARD</span>
              <h1 className="font-display text-paper" style={{ fontSize: '3.5rem', letterSpacing: '-0.02em', lineHeight: 1 }}>
                WELCOME<br /><span style={{ color: 'var(--accent)' }}>BACK.</span>
              </h1>
            </div>
            <Link href="/app" className="btn-primary no-underline hidden md:flex">
              New Personalization →
            </Link>
          </div>

          {/* Quick Stats */}
          <div className="grid grid-cols-3 gap-px my-8" style={{ background: 'rgba(245,240,232,0.08)' }}>
            {[
              { label: 'Sessions Today', value: '12', icon: '◎' },
              { label: 'Avg Lift', value: '22%', icon: '◈' },
              { label: 'Pages', value: '89', icon: '⊞' },
            ].map(s => (
              <div key={s.label} className="p-6 flex items-center gap-4" style={{ background: 'var(--ink)' }}>
                <span style={{ color: 'var(--accent)', fontSize: '1.5rem' }}>{s.icon}</span>
                <div>
                  <p className="font-display text-3xl" style={{ color: 'var(--paper)' }}>{s.value}</p>
                  <p className="font-mono text-xs" style={{ color: 'var(--muted)' }}>{s.label}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Recent Sessions */}
            <div className="md:col-span-2 card">
              <div className="p-5 border-b border-brutal-sm">
                <p className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Recent Sessions</p>
              </div>
              <div className="divide-y" style={{ borderColor: 'rgba(245,240,232,0.06)' }}>
                {RECENT.map((s, i) => (
                  <div key={i} className="p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div style={{ width: '6px', height: '6px', background: PERSONA_C[s.persona], borderRadius: '50%' }}></div>
                      <div>
                        <p className="font-mono text-xs" style={{ color: 'var(--paper)' }}>{s.url}</p>
                        <p className="font-mono text-xs mt-0.5" style={{ color: 'var(--muted)', fontSize: '0.65rem' }}>{s.time}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs" style={{ color: PERSONA_C[s.persona] }}>{s.persona}</span>
                      <span className="font-mono text-xs" style={{ color: '#44dd88' }}>{s.lift}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="p-4">
                <Link href="/analytics" className="font-mono text-xs no-underline" style={{ color: 'var(--accent)' }}>
                  View all sessions →
                </Link>
              </div>
            </div>

            {/* Quick Actions */}
            <div className="space-y-4">
              <div className="card p-5">
                <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>Quick Actions</p>
                <div className="space-y-3">
                  {[
                    { label: 'New Personalization', href: '/app', icon: '→' },
                    { label: 'View Analytics', href: '/analytics', icon: '◈' },
                    { label: 'Read Docs', href: '/docs', icon: '⊞' },
                    { label: 'Upgrade Plan', href: '/pricing', icon: '✦' },
                  ].map(a => (
                    <Link key={a.label} href={a.href} className="flex items-center justify-between p-3 no-underline group transition-all" style={{ border: '1px solid rgba(245,240,232,0.08)' }}>
                      <span className="font-mono text-xs" style={{ color: 'var(--paper)' }}>{a.label}</span>
                      <span style={{ color: 'var(--accent)' }}>{a.icon}</span>
                    </Link>
                  ))}
                </div>
              </div>

              {/* API Key */}
              <div className="card-accent p-5">
                <p className="font-mono text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--muted)' }}>API Key</p>
                <div className="input-brutal font-mono text-xs mb-3" style={{ letterSpacing: '0.1em' }}>
                  trp_••••••••••••••••
                </div>
                <button className="btn-ghost w-full text-center" style={{ fontSize: '0.65rem' }}>Reveal Key</button>
              </div>

              {/* Plan */}
              <div className="card p-5">
                <div className="flex items-center justify-between mb-4">
                  <p className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Current Plan</p>
                  <span className="tag tag-paper">FREE</span>
                </div>
                <div className="mb-3">
                  <div className="flex justify-between mb-1">
                    <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>Sessions used</span>
                    <span className="font-mono text-xs" style={{ color: 'var(--paper)' }}>12/20</span>
                  </div>
                  <div style={{ background: 'rgba(245,240,232,0.06)', height: '4px' }}>
                    <div style={{ width: '60%', height: '100%', background: 'var(--accent)' }}></div>
                  </div>
                </div>
                <Link href="/pricing" className="btn-primary w-full justify-center no-underline text-xs">
                  Upgrade to Pro →
                </Link>
              </div>
            </div>
          </div>

          {/* Agent Status */}
          <div className="card p-6 mb-8">
            <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>Agent Pipeline Status</p>
            <div className="grid grid-cols-5 gap-4">
              {[
                { name: 'Ad Analysis', status: 'online' },
                { name: 'Page Parser', status: 'online' },
                { name: 'CRO Optimizer', status: 'online' },
                { name: 'Content Gen', status: 'online' },
                { name: 'Validator', status: 'online' },
              ].map((a, i) => (
                <div key={a.name} className="flex items-center gap-2">
                  <div className="agent-dot active"></div>
                  <div>
                    <p className="font-mono text-xs" style={{ color: 'var(--paper)', fontSize: '0.65rem' }}>Agent {String(i + 1).padStart(2, '0')}</p>
                    <p className="font-mono text-xs" style={{ color: 'var(--muted)', fontSize: '0.6rem' }}>{a.name}</p>
                  </div>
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
