import Head from 'next/head'
import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const SESSIONS = [
  { id: 'TRP-001', url: 'stripe.com/payments', persona: 'developer', changes: 4, lift: '+18%', status: 'complete', date: '2025-05-10' },
  { id: 'TRP-002', url: 'notion.so', persona: 'founder', changes: 3, lift: '+22%', status: 'complete', date: '2025-05-10' },
  { id: 'TRP-003', url: 'linear.app', persona: 'investor', changes: 5, lift: '+31%', status: 'complete', date: '2025-05-09' },
  { id: 'TRP-004', url: 'vercel.com', persona: 'developer', changes: 2, lift: '+12%', status: 'complete', date: '2025-05-09' },
  { id: 'TRP-005', url: 'figma.com', persona: 'marketer', changes: 6, lift: '+27%', status: 'complete', date: '2025-05-08' },
  { id: 'TRP-006', url: 'loom.com', persona: 'founder', changes: 4, lift: '+19%', status: 'complete', date: '2025-05-08' },
]

const PERSONA_DIST = [
  { persona: 'Developer', count: 42, color: '#6699ff', pct: 34 },
  { persona: 'Founder', count: 38, color: '#ff7755', pct: 31 },
  { persona: 'Investor', count: 24, color: '#ffcc44', pct: 19 },
  { persona: 'Marketer', count: 20, color: '#44dd88', pct: 16 },
]

const WEEKLY = [
  { day: 'Mon', sessions: 8, avgLift: 18 },
  { day: 'Tue', sessions: 12, avgLift: 22 },
  { day: 'Wed', sessions: 7, avgLift: 19 },
  { day: 'Thu', sessions: 15, avgLift: 28 },
  { day: 'Fri', sessions: 18, avgLift: 24 },
  { day: 'Sat', sessions: 5, avgLift: 21 },
  { day: 'Sun', sessions: 3, avgLift: 15 },
]

const maxSessions = Math.max(...WEEKLY.map(w => w.sessions))

const PERSONA_COLORS = {
  developer: { bg: 'rgba(102,153,255,0.1)', border: 'rgba(102,153,255,0.4)', text: '#6699ff' },
  founder: { bg: 'rgba(255,119,85,0.1)', border: 'rgba(255,119,85,0.4)', text: '#ff7755' },
  investor: { bg: 'rgba(255,204,68,0.1)', border: 'rgba(255,204,68,0.4)', text: '#ffcc44' },
  marketer: { bg: 'rgba(68,221,136,0.1)', border: 'rgba(68,221,136,0.4)', text: '#44dd88' },
}

export default function Analytics() {
  const [filter, setFilter] = useState('all')
  const filtered = filter === 'all' ? SESSIONS : SESSIONS.filter(s => s.persona === filter)

  return (
    <>
      <Head><title>Morphr — Analytics</title></Head>
      <div className="noise min-h-screen">
        <Navbar />
        <div className="pt-20 max-w-7xl mx-auto px-6">

          {/* Header */}
          <div className="py-12 border-b border-brutal-sm">
            <div className="flex items-center justify-between">
              <div>
                <span className="tag tag-paper mb-3 inline-block">ANALYTICS</span>
                <h1 className="font-display text-paper" style={{ fontSize: '3.5rem', letterSpacing: '-0.02em', lineHeight: 1 }}>
                  PERFORMANCE<br />DASHBOARD
                </h1>
              </div>
              <div className="hidden md:flex items-center gap-2">
                <div className="agent-dot active"></div>
                <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>Live data</span>
              </div>
            </div>
          </div>

          {/* KPI Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px my-8" style={{ background: 'rgba(245,240,232,0.08)' }}>
            {[
              { label: 'Total Sessions', value: '124', sub: '+18 this week' },
              { label: 'Avg Conversion Lift', value: '22.4%', sub: 'across all personas' },
              { label: 'Pages Personalized', value: '89', sub: 'unique URLs' },
              { label: 'Agent Success Rate', value: '97.2%', sub: 'validation passed' },
            ].map(kpi => (
              <div key={kpi.label} className="p-6" style={{ background: 'var(--ink)' }}>
                <p className="font-mono text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--muted)' }}>{kpi.label}</p>
                <p className="font-display text-4xl mb-1" style={{ color: 'var(--accent)' }}>{kpi.value}</p>
                <p className="font-mono text-xs" style={{ color: 'var(--muted)' }}>{kpi.sub}</p>
              </div>
            ))}
          </div>

          <div className="grid md:grid-cols-3 gap-6 mb-8">
            {/* Weekly Sessions Chart */}
            <div className="md:col-span-2 card p-6">
              <p className="font-mono text-xs uppercase tracking-widest mb-6" style={{ color: 'var(--muted)' }}>Sessions This Week</p>
              <div className="flex items-end gap-3 h-32">
                {WEEKLY.map(w => (
                  <div key={w.day} className="flex-1 flex flex-col items-center gap-2">
                    <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>{w.sessions}</span>
                    <div
                      style={{
                        width: '100%',
                        height: `${(w.sessions / maxSessions) * 100}%`,
                        background: 'var(--accent)',
                        minHeight: '4px',
                        transition: 'height 0.3s ease',
                      }}
                    ></div>
                    <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>{w.day}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Persona Distribution */}
            <div className="card p-6">
              <p className="font-mono text-xs uppercase tracking-widest mb-6" style={{ color: 'var(--muted)' }}>Persona Distribution</p>
              <div className="space-y-4">
                {PERSONA_DIST.map(p => (
                  <div key={p.persona}>
                    <div className="flex justify-between mb-1">
                      <span className="font-mono text-xs" style={{ color: p.color }}>{p.persona}</span>
                      <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>{p.pct}%</span>
                    </div>
                    <div style={{ background: 'rgba(245,240,232,0.06)', height: '4px' }}>
                      <div style={{ width: `${p.pct}%`, height: '100%', background: p.color, transition: 'width 1s ease' }}></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Agent Performance */}
          <div className="card p-6 mb-8">
            <p className="font-mono text-xs uppercase tracking-widest mb-6" style={{ color: 'var(--muted)' }}>Agent Performance</p>
            <div className="grid grid-cols-5 gap-4">
              {[
                { name: 'Ad Analysis', success: 99, avg: '1.2s' },
                { name: 'Page Parser', success: 94, avg: '2.1s' },
                { name: 'CRO Optimizer', success: 98, avg: '1.8s' },
                { name: 'Content Gen', success: 96, avg: '3.4s' },
                { name: 'Validator', success: 99, avg: '1.1s' },
              ].map((a, i) => (
                <div key={a.name} className="text-center">
                  <div className="font-mono text-xs mb-3" style={{ color: 'var(--muted)' }}>Agent {String(i + 1).padStart(2, '0')}</div>
                  <div className="relative w-12 h-12 mx-auto mb-3">
                    <svg viewBox="0 0 36 36" className="w-12 h-12 -rotate-90">
                      <circle cx="18" cy="18" r="15.9" fill="none" stroke="rgba(245,240,232,0.06)" strokeWidth="3"/>
                      <circle cx="18" cy="18" r="15.9" fill="none" stroke="var(--accent)" strokeWidth="3"
                        strokeDasharray={`${a.success} 100`} strokeLinecap="round"/>
                    </svg>
                    <span className="absolute inset-0 flex items-center justify-center font-mono text-xs" style={{ color: 'var(--paper)' }}>{a.success}%</span>
                  </div>
                  <p className="font-mono text-xs font-medium mb-1" style={{ color: 'var(--paper)', fontSize: '0.65rem' }}>{a.name}</p>
                  <p className="font-mono text-xs" style={{ color: 'var(--muted)', fontSize: '0.6rem' }}>avg {a.avg}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Session History */}
          <div className="card mb-12">
            <div className="p-6 border-b border-brutal-sm flex items-center justify-between">
              <p className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Session History</p>
              <div className="flex gap-2">
                {['all', 'developer', 'founder', 'investor', 'marketer'].map(f => (
                  <button
                    key={f}
                    onClick={() => setFilter(f)}
                    className="btn-ghost"
                    style={{ color: filter === f ? 'var(--accent)' : 'var(--muted)', borderColor: filter === f ? 'var(--accent)' : 'rgba(245,240,232,0.1)' }}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>
            <table className="data-table">
              <thead>
                <tr>
                  <th>Session ID</th>
                  <th>URL</th>
                  <th>Persona</th>
                  <th>Changes</th>
                  <th>Est. Lift</th>
                  <th>Date</th>
                </tr>
              </thead>
              <tbody>
                {filtered.map(s => {
                  const pc = PERSONA_COLORS[s.persona]
                  return (
                    <tr key={s.id}>
                      <td className="font-mono text-xs" style={{ color: 'var(--accent)' }}>{s.id}</td>
                      <td className="font-mono text-xs" style={{ color: 'var(--paper)' }}>{s.url}</td>
                      <td>
                        <span className="tag" style={{ borderColor: pc.border, color: pc.text, background: pc.bg }}>
                          {s.persona}
                        </span>
                      </td>
                      <td className="font-mono text-xs" style={{ color: 'var(--paper)' }}>{s.changes} fields</td>
                      <td className="font-mono text-xs" style={{ color: '#44dd88' }}>{s.lift}</td>
                      <td className="font-mono text-xs" style={{ color: 'var(--muted)' }}>{s.date}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
        <Footer />
      </div>
    </>
  )
}
