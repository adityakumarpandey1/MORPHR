import Head from 'next/head'
import { useState, useEffect, useRef } from 'react'
import Navbar from '../components/Navbar'

export default function Preview() {
  const [originalHtml, setOriginalHtml] = useState('')
  const [personalizedHtml, setPersonalizedHtml] = useState('')
  const [persona, setPersona] = useState('')
  const [changes, setChanges] = useState([])
  const [insights, setInsights] = useState([])
  const [estimatedLift, setEstimatedLift] = useState('')
  const [activeChange, setActiveChange] = useState(null)
  const [viewLayout, setViewLayout] = useState('split') // 'split' | 'overlay' | 'changes'
  const origRef = useRef()
  const persRef = useRef()

  const PERSONA_COLORS = {
    developer: '#6699ff',
    founder: '#ff7755',
    investor: '#ffcc44',
    marketer: '#44dd88',
  }

  useEffect(() => {
    // Read data from sessionStorage (set by app.js before navigating here)
    try {
      const data = JSON.parse(sessionStorage.getItem('morphr_preview') || '{}')
      if (data.personalizedHtml) {
        setPersonalizedHtml(data.personalizedHtml)
        setOriginalHtml(data.originalHtml || '')
        setPersona(data.persona || '')
        setChanges(data.changes || [])
        setInsights(data.insights || [])
        setEstimatedLift(data.estimatedLift || '')
      }
    } catch (e) {}
  }, [])

  const personaColor = PERSONA_COLORS[persona] || 'var(--accent)'

  const downloadHtml = (html, label) => {
    const blob = new Blob([html], { type: 'text/html' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `morphr-${label}-${persona}.html`
    a.click()
  }

  if (!personalizedHtml) {
    return (
      <>
        <Head><title>Morphr — Preview</title></Head>
        <div className="noise min-h-screen">
          <Navbar />
          <div className="pt-32 text-center px-6">
            <p className="font-display text-paper mb-4" style={{ fontSize: '3rem' }}>NO PREVIEW DATA</p>
            <p className="font-mono text-xs mb-8" style={{ color: 'var(--muted)' }}>
              Run a personalization first from the Try It page, then click "Open Side-by-Side Preview".
            </p>
            <a href="/app" className="btn-primary no-underline">← Go to Try It</a>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <Head><title>Morphr — Side-by-Side Preview</title></Head>
      <div className="noise" style={{ height: '100vh', display: 'flex', flexDirection: 'column' }}>
        <Navbar />

        {/* Control Bar */}
        <div className="px-6 py-3 flex items-center justify-between flex-wrap gap-3" style={{
          borderBottom: '1px solid rgba(245,240,232,0.08)',
          background: 'var(--ink)',
          marginTop: '56px',
          flexShrink: 0,
        }}>
          <div className="flex items-center gap-4">
            <span className="font-display text-paper tracking-widest" style={{ fontSize: '1.2rem' }}>PREVIEW</span>
            <span className="tag" style={{ borderColor: personaColor, color: personaColor }}>
              {persona.toUpperCase()}
            </span>
            {estimatedLift && (
              <span className="font-mono text-xs" style={{ color: '#44dd88' }}>Est. lift: {estimatedLift}</span>
            )}
            <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>
              {changes.length} field{changes.length !== 1 ? 's' : ''} changed
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Layout switcher */}
            {['split', 'overlay', 'changes'].map(mode => (
              <button
                key={mode}
                onClick={() => setViewLayout(mode)}
                className="btn-ghost"
                style={{
                  fontSize: '0.65rem',
                  color: viewLayout === mode ? 'var(--accent)' : 'var(--muted)',
                  borderColor: viewLayout === mode ? 'var(--accent)' : 'rgba(245,240,232,0.1)',
                }}
              >
                {mode === 'split' ? '⊞ Split' : mode === 'overlay' ? '◈ Overlay' : '✦ Changes'}
              </button>
            ))}
            <div style={{ width: '1px', height: '20px', background: 'rgba(245,240,232,0.1)' }}></div>
            <button onClick={() => downloadHtml(personalizedHtml, 'personalized')} className="btn-primary" style={{ fontSize: '0.65rem', padding: '0.4rem 0.8rem' }}>
              ↓ Download
            </button>
            <a href="/app" className="btn-ghost" style={{ fontSize: '0.65rem', textDecoration: 'none' }}>← Back</a>
          </div>
        </div>

        {/* SPLIT VIEW */}
        {viewLayout === 'split' && (
          <div style={{ flex: 1, display: 'grid', gridTemplateColumns: '1fr 1fr', overflow: 'hidden' }}>
            {/* Original */}
            <div style={{ display: 'flex', flexDirection: 'column', borderRight: '2px solid rgba(245,240,232,0.08)' }}>
              <div className="px-4 py-2 flex items-center justify-between flex-shrink-0" style={{ background: 'rgba(245,240,232,0.03)', borderBottom: '1px solid rgba(245,240,232,0.08)' }}>
                <div className="flex items-center gap-2">
                  <div style={{ width: '8px', height: '8px', background: 'rgba(245,240,232,0.3)', borderRadius: '50%' }}></div>
                  <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>ORIGINAL PAGE</span>
                </div>
                {originalHtml && (
                  <button onClick={() => downloadHtml(originalHtml, 'original')} className="btn-ghost" style={{ fontSize: '0.6rem', padding: '2px 8px' }}>
                    ↓ Original
                  </button>
                )}
              </div>
              <iframe
                ref={origRef}
                srcDoc={originalHtml || `<html><body style="font-family:sans-serif;padding:40px;color:#666;background:#f5f5f5"><h2>Original page not available</h2><p>Only the personalized version was generated.</p></body></html>`}
                style={{ flex: 1, border: 'none', width: '100%' }}
                title="Original Page"
                sandbox="allow-scripts allow-same-origin"
              />
            </div>

            {/* Personalized */}
            <div style={{ display: 'flex', flexDirection: 'column' }}>
              <div className="px-4 py-2 flex items-center justify-between flex-shrink-0" style={{ background: `${personaColor}08`, borderBottom: `1px solid ${personaColor}30` }}>
                <div className="flex items-center gap-2">
                  <div style={{ width: '8px', height: '8px', background: personaColor, borderRadius: '50%', animation: 'pulseDot 1.4s ease-in-out infinite' }}></div>
                  <span className="font-mono text-xs" style={{ color: personaColor }}>
                    PERSONALIZED FOR {persona.toUpperCase()}
                  </span>
                </div>
                <button onClick={() => downloadHtml(personalizedHtml, 'personalized')} className="btn-primary" style={{ fontSize: '0.6rem', padding: '2px 10px' }}>
                  ↓ Download
                </button>
              </div>
              <iframe
                ref={persRef}
                srcDoc={personalizedHtml}
                style={{ flex: 1, border: 'none', width: '100%' }}
                title="Personalized Page"
                sandbox="allow-scripts allow-same-origin"
              />
            </div>
          </div>
        )}

        {/* CHANGES VIEW */}
        {viewLayout === 'changes' && (
          <div style={{ flex: 1, overflow: 'auto' }} className="px-6 py-8">
            <div className="max-w-4xl mx-auto">

              {/* Summary */}
              <div className="grid grid-cols-3 gap-px mb-8" style={{ background: 'rgba(245,240,232,0.08)' }}>
                {[
                  { label: 'Fields Changed', value: changes.length },
                  { label: 'Est. Conversion Lift', value: estimatedLift || 'N/A' },
                  { label: 'Persona', value: persona.toUpperCase() },
                ].map(s => (
                  <div key={s.label} className="p-5 text-center" style={{ background: 'var(--ink)' }}>
                    <p className="font-display mb-1" style={{ fontSize: '2rem', color: 'var(--accent)' }}>{s.value}</p>
                    <p className="font-mono text-xs" style={{ color: 'var(--muted)' }}>{s.label}</p>
                  </div>
                ))}
              </div>

              {/* Changes diff */}
              <div className="mb-8">
                <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>What Changed</p>
                {changes.length > 0 ? (
                  <div className="space-y-5">
                    {changes.map((change, i) => (
                      <div key={i} className="card p-5">
                        <div className="flex items-center gap-3 mb-3">
                          <span className="tag tag-accent">{change.field.toUpperCase()}</span>
                          <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>field changed</span>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <p className="font-mono mb-2" style={{ color: 'var(--muted)', fontSize: '0.6rem', textTransform: 'uppercase' }}>Before</p>
                            <div className="p-3 font-mono text-xs leading-relaxed" style={{ background: 'rgba(245,240,232,0.03)', borderLeft: '3px solid rgba(245,240,232,0.15)', color: 'var(--muted)', textDecoration: 'line-through' }}>
                              {change.original || '(empty)'}
                            </div>
                          </div>
                          <div>
                            <p className="font-mono mb-2" style={{ color: personaColor, fontSize: '0.6rem', textTransform: 'uppercase' }}>After ({persona})</p>
                            <div className="p-3 font-mono text-xs leading-relaxed" style={{ background: `${personaColor}08`, borderLeft: `3px solid ${personaColor}`, color: 'var(--paper)' }}>
                              {change.updated}
                            </div>
                          </div>
                        </div>
                        <p className="font-mono text-xs mt-3" style={{ color: 'var(--accent)', fontSize: '0.65rem' }}>
                          ◈ CRO Reason: {change.reason}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="card p-6 text-center">
                    <p className="font-mono text-xs" style={{ color: 'var(--muted)' }}>No field-level changes recorded.</p>
                  </div>
                )}
              </div>

              {/* Insights */}
              {insights.length > 0 && (
                <div>
                  <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>Persona Insights</p>
                  <div className="space-y-3">
                    {insights.map((insight, i) => (
                      <div key={i} className="card p-4 flex items-start gap-3">
                        <span style={{ color: personaColor, flexShrink: 0 }}>◈</span>
                        <p className="font-mono text-sm" style={{ color: 'var(--paper)' }}>{insight}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Download */}
              <div className="flex gap-3 mt-8">
                <button onClick={() => downloadHtml(personalizedHtml, 'personalized')} className="btn-primary">
                  ↓ Download Personalized HTML
                </button>
                <button onClick={() => setViewLayout('split')} className="btn-secondary">
                  ⊞ Open Split View
                </button>
              </div>
            </div>
          </div>
        )}

        {/* OVERLAY VIEW — shows personalized with toggle */}
        {viewLayout === 'overlay' && (
          <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
            <div className="px-4 py-2 flex items-center gap-4 flex-shrink-0" style={{ background: 'rgba(245,240,232,0.03)', borderBottom: '1px solid rgba(245,240,232,0.08)' }}>
              <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>Click to toggle between original and personalized</span>
              <OverlayToggle
                personalizedHtml={personalizedHtml}
                originalHtml={originalHtml}
                persona={persona}
                personaColor={personaColor}
              />
            </div>
            <OverlayFrame
              personalizedHtml={personalizedHtml}
              originalHtml={originalHtml}
              personaColor={personaColor}
            />
          </div>
        )}
      </div>
    </>
  )
}

function OverlayToggle({ personalizedHtml, originalHtml, persona, personaColor }) {
  return null // handled inside OverlayFrame
}

function OverlayFrame({ personalizedHtml, originalHtml, personaColor }) {
  const [showing, setShowing] = useState('personalized')
  return (
    <div style={{ flex: 1, position: 'relative' }}>
      <iframe
        srcDoc={showing === 'personalized' ? personalizedHtml : (originalHtml || personalizedHtml)}
        style={{ width: '100%', height: '100%', border: 'none' }}
        sandbox="allow-scripts allow-same-origin"
      />
      <button
        onClick={() => setShowing(s => s === 'personalized' ? 'original' : 'personalized')}
        style={{
          position: 'absolute', bottom: '24px', left: '50%', transform: 'translateX(-50%)',
          background: 'var(--ink)', color: showing === 'personalized' ? personaColor : 'var(--paper)',
          border: `2px solid ${showing === 'personalized' ? personaColor : 'rgba(245,240,232,0.3)'}`,
          fontFamily: 'var(--font-mono)', fontSize: '0.75rem', padding: '10px 24px',
          cursor: 'pointer', letterSpacing: '0.1em', textTransform: 'uppercase',
          boxShadow: '0 4px 20px rgba(0,0,0,0.5)',
        }}
      >
        {showing === 'personalized' ? '← Show Original' : 'Show Personalized →'}
      </button>
    </div>
  )
}