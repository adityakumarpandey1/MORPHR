import Head from 'next/head'
import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const PERSONAS = [
  { id: 'developer', label: 'Developer', color: '#6699ff' },
  { id: 'founder',   label: 'Founder',   color: '#ff7755' },
  { id: 'investor',  label: 'Investor',  color: '#ffcc44' },
  { id: 'marketer',  label: 'Marketer',  color: '#44dd88' },
]

export default function Compare() {
  const [url, setUrl]       = useState('')
  const [adCopy, setAdCopy] = useState('')
  const [loading, setLoading] = useState(false)
  const [results, setResults] = useState(null)
  const [error, setError]   = useState('')
  const [progress, setProgress] = useState([])

  const runAll = async () => {
    if (!url || !adCopy) { setError('URL and ad copy are required'); return }
    setError('')
    setLoading(true)
    setResults(null)
    setProgress([])

    const out = {}
    for (const p of PERSONAS) {
      setProgress(prev => [...prev, `Running pipeline for ${p.label}...`])
      try {
        const res = await fetch('/api/personalize', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ url, adCopy, persona: p.id }),
        })
        const data = await res.json()
        out[p.id] = data
      } catch (e) {
        out[p.id] = { error: e.message }
      }
    }
    setResults(out)
    setLoading(false)
    setProgress([])
  }

  return (
    <>
      <Head><title>Morphr — Multi-Persona Compare</title></Head>
      <div className="noise min-h-screen">
        <Navbar />
        <div className="pt-20 max-w-7xl mx-auto px-6">

          <div className="py-12 border-b border-brutal-sm">
            <span className="tag tag-accent mb-3 inline-block">MULTI-PERSONA MODE</span>
            <h1 className="font-display text-paper" style={{ fontSize: '3.5rem', letterSpacing: '-0.02em', lineHeight: 1 }}>
              4 PERSONAS.<br /><span style={{ color: 'var(--accent)' }}>ONE PAGE.</span>
            </h1>
            <p className="font-mono text-xs mt-4" style={{ color: 'var(--muted)' }}>
              Run all 4 persona pipelines simultaneously and compare results side by side.
            </p>
          </div>

          {/* Input */}
          <div className="py-8 grid md:grid-cols-2 gap-6 border-b border-brutal-sm">
            <div>
              <label className="font-mono text-xs uppercase tracking-widest mb-2 block" style={{ color: 'var(--muted)' }}>Landing Page URL</label>
              <input className="input-brutal" placeholder="https://yoursite.com" value={url} onChange={e => setUrl(e.target.value)} />
            </div>
            <div>
              <label className="font-mono text-xs uppercase tracking-widest mb-2 block" style={{ color: 'var(--muted)' }}>Ad Copy</label>
              <input className="input-brutal" placeholder="Paste your ad copy..." value={adCopy} onChange={e => setAdCopy(e.target.value)} />
            </div>
            {error && <div className="card-accent p-3 md:col-span-2"><p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>⚠ {error}</p></div>}
            <div className="md:col-span-2">
              <button onClick={runAll} disabled={loading} className="btn-primary" style={{ opacity: loading ? 0.6 : 1 }}>
                {loading ? 'Running 4 Pipelines...' : 'Run All 4 Personas →'}
              </button>
              <span className="font-mono text-xs ml-4" style={{ color: 'var(--muted)' }}>Uses 4× API credits</span>
            </div>
          </div>

          {/* Progress */}
          {loading && (
            <div className="py-8 space-y-2">
              {progress.map((p, i) => (
                <div key={i} className="flex items-center gap-3">
                  <div className="agent-dot active"></div>
                  <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>{p}</span>
                </div>
              ))}
            </div>
          )}

          {/* Results Grid */}
          {results && !loading && (
            <div className="py-8">
              <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
                {PERSONAS.map(p => {
                  const r = results[p.id]
                  return (
                    <div key={p.id} className="card" style={{ borderTop: `3px solid ${p.color}` }}>
                      <div className="p-4 border-b border-brutal-sm">
                        <span className="font-mono text-xs font-medium" style={{ color: p.color }}>{p.label}</span>
                      </div>
                      {r?.error ? (
                        <div className="p-4"><p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>Error: {r.error}</p></div>
                      ) : (
                        <div className="p-4 space-y-4">
                          {r?.personalized && Object.entries(r.personalized).map(([key, val]) => (
                            <div key={key}>
                              <p className="font-mono mb-1" style={{ color: 'var(--muted)', fontSize: '0.6rem', textTransform: 'uppercase', letterSpacing: '0.1em' }}>{key}</p>
                              <p className="font-mono text-xs leading-relaxed" style={{ color: 'var(--paper)' }}>{val}</p>
                            </div>
                          ))}
                          {r?.estimatedLift && (
                            <div className="pt-2" style={{ borderTop: '1px solid rgba(245,240,232,0.08)' }}>
                              <span className="font-mono text-xs" style={{ color: p.color }}>Est. lift: {r.estimatedLift}</span>
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  )
                })}
              </div>
            </div>
          )}

          {/* Empty state */}
          {!loading && !results && (
            <div className="py-20 text-center">
              <div className="flex justify-center gap-4 mb-6">
                {PERSONAS.map(p => (
                  <div key={p.id} className="w-3 h-3 rounded-full" style={{ background: p.color, opacity: 0.4 }}></div>
                ))}
              </div>
              <p className="font-mono text-xs" style={{ color: 'var(--muted)' }}>Enter a URL and ad copy to generate all 4 persona versions</p>
            </div>
          )}
        </div>
        <Footer />
      </div>
    </>
  )
}
