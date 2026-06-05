import Head from 'next/head'
import { useState, useEffect } from 'react'
import Navbar from '../components/Navbar'

const PERSONAS = [
  { id: 'developer', label: 'Developer', icon: '⌨', color: '#6699ff', desc: 'Technical, API-focused, wants code examples' },
  { id: 'founder',   label: 'Founder',   icon: '◎', color: '#ff7755', desc: 'ROI-driven, time-sensitive, wants quick wins' },
  { id: 'investor',  label: 'Investor',  icon: '◈', color: '#ffcc44', desc: 'Market-sizing, traction metrics, team credibility' },
  { id: 'marketer',  label: 'Marketer',  icon: '✦', color: '#44dd88', desc: 'Conversion copy, channel fit, brand alignment' },
]

const REFERRER_MAP = {
  'github.com': 'developer', 'stackoverflow.com': 'developer', 'dev.to': 'developer',
  'producthunt.com': 'founder', 'linkedin.com': 'founder', 'twitter.com': 'founder', 'x.com': 'founder',
  'crunchbase.com': 'investor', 'angellist.com': 'investor', 'techcrunch.com': 'investor',
  'facebook.com': 'marketer', 'instagram.com': 'marketer', 'tiktok.com': 'marketer',
}

const AGENT_STEPS = [
  { id: 1, name: 'Ad Analysis Agent', desc: 'Extracting intent, tone, and audience signals...' },
  { id: 2, name: 'Landing Page Parser', desc: 'Identifying headings, CTAs, and page structure...' },
  { id: 3, name: 'CRO Optimization Agent', desc: 'Planning rewrites using 40+ conversion principles...' },
  { id: 4, name: 'Content Generation Agent', desc: 'Writing personalized copy for this persona...' },
  { id: 5, name: 'Validation Agent', desc: 'Cross-checking outputs, preventing hallucinations...' },
]

const STATUS_CONFIG = {
  VERIFIED: { color: '#44dd88', bg: 'rgba(68,221,136,0.08)', border: 'rgba(68,221,136,0.3)', icon: '✓', label: 'VERIFIED' },
  WARNING:  { color: '#ffcc44', bg: 'rgba(255,204,68,0.08)',  border: 'rgba(255,204,68,0.3)',  icon: '⚠', label: 'WARNING'  },
  VIOLATION:{ color: '#ff3d00', bg: 'rgba(255,61,0,0.08)',    border: 'rgba(255,61,0,0.3)',    icon: '✗', label: 'VIOLATION'},
}

const OVERALL_CONFIG = {
  SAFE:      { color: '#44dd88', label: 'All claims verified — safe to use' },
  WARNING:   { color: '#ffcc44', label: 'Some claims unverified — review before using' },
  VIOLATION: { color: '#ff3d00', label: 'False or harmful claims detected — do not use as-is' },
}

// Severity config for the post-personalization policy warning banner
const SEVERITY_CONFIG = {
  high:   { color: '#ff3d00', bg: 'rgba(255,61,0,0.08)',   border: 'rgba(255,61,0,0.35)',   icon: '✗', label: 'HIGH SEVERITY' },
  medium: { color: '#ffcc44', bg: 'rgba(255,204,68,0.08)', border: 'rgba(255,204,68,0.35)', icon: '⚠', label: 'MEDIUM SEVERITY' },
  low:    { color: '#6699ff', bg: 'rgba(102,153,255,0.08)', border: 'rgba(102,153,255,0.35)', icon: 'ℹ', label: 'LOW SEVERITY' },
  none:   { color: '#44dd88', bg: 'rgba(68,221,136,0.08)', border: 'rgba(68,221,136,0.3)',  icon: '✓', label: 'VERIFIED' },
}

function detectPersonaFromReferrer() {
  if (typeof window === 'undefined') return null
  try {
    const ref = document.referrer || ''
    const params = new URLSearchParams(window.location.search)
    const utmSource = params.get('utm_source') || ''
    const combined = (ref + ' ' + utmSource).toLowerCase()
    for (const [domain, persona] of Object.entries(REFERRER_MAP)) {
      if (combined.includes(domain)) return persona
    }
  } catch (e) {}
  return null
}

// ── Policy Warning Banner ─────────────────────────────────────────────────────
function PolicyWarningBanner({ policyCheck, onDismiss }) {
  if (!policyCheck || !policyCheck.hasConflict) return null

  const severityCfg = SEVERITY_CONFIG[policyCheck.severity] || SEVERITY_CONFIG.medium

  return (
    <div
      className="mb-4 p-4"
      style={{
        background: severityCfg.bg,
        border: `1px solid ${severityCfg.border}`,
        borderLeft: `3px solid ${severityCfg.color}`,
      }}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-start gap-3 flex-1">
          <span className="font-mono text-sm flex-shrink-0 mt-0.5" style={{ color: severityCfg.color }}>
            {severityCfg.icon}
          </span>
          <div className="flex-1">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-mono text-xs font-bold uppercase tracking-widest" style={{ color: severityCfg.color }}>
                Ad Copy Conflict — {severityCfg.label}
              </span>
            </div>
            <p className="font-mono text-xs leading-relaxed mb-2" style={{ color: 'var(--paper)' }}>
              {policyCheck.warning}
            </p>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <div className="p-2" style={{ background: 'rgba(255,61,0,0.06)', border: '1px solid rgba(255,61,0,0.2)' }}>
                <p className="font-mono mb-1" style={{ color: 'var(--muted)', fontSize: '0.6rem', textTransform: 'uppercase' }}>Ad claims</p>
                <p className="font-mono text-xs" style={{ color: '#ff3d00' }}>"{policyCheck.adClaim}"</p>
              </div>
              <div className="p-2" style={{ background: 'rgba(68,221,136,0.06)', border: '1px solid rgba(68,221,136,0.2)' }}>
                <p className="font-mono mb-1" style={{ color: 'var(--muted)', fontSize: '0.6rem', textTransform: 'uppercase' }}>Page says</p>
                <p className="font-mono text-xs" style={{ color: '#44dd88' }}>"{policyCheck.pageClaim}"</p>
              </div>
            </div>
          </div>
        </div>
        {onDismiss && (
          <button
            onClick={onDismiss}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', fontSize: '0.7rem', flexShrink: 0 }}
          >✕</button>
        )}
      </div>
    </div>
  )
}

export default function App() {
  const [url, setUrl]                         = useState('')
  const [adCopy, setAdCopy]                   = useState('')
  const [selectedPersona, setSelectedPersona] = useState('founder')
  const [autoDetected, setAutoDetected]       = useState(null)
  const [loading, setLoading]                 = useState(false)
  const [currentStep, setCurrentStep]         = useState(0)
  const [result, setResult]                   = useState(null)
  const [error, setError]                     = useState('')
  const [activeTab, setActiveTab]             = useState('original')
  const [viewMode, setViewMode]               = useState('tabs')

  // Policy checker state (pre-submit, live check via check-policy)
  const [policyLoading, setPolicyLoading]     = useState(false)
  const [policyResult, setPolicyResult]       = useState(null)
  const [policyError, setPolicyError]         = useState('')
  const [adCopyToUse, setAdCopyToUse]         = useState('')
  const [showPolicyPanel, setShowPolicyPanel] = useState(false)

  // NEW: post-personalization policy warning from personalize API
  const [showPipelineWarning, setShowPipelineWarning] = useState(true)

  useEffect(() => {
    const detected = detectPersonaFromReferrer()
    if (detected) { setAutoDetected(detected); setSelectedPersona(detected) }
  }, [])

  // Auto-check policy when ad copy is typed (debounced)
  useEffect(() => {
    if (!adCopy || adCopy.length < 20 || !url) {
      setPolicyResult(null)
      setAdCopyToUse(adCopy)
      return
    }
    const timer = setTimeout(() => {
      checkPolicy()
    }, 1500)
    return () => clearTimeout(timer)
  }, [adCopy, url])

  const checkPolicy = async () => {
    if (!url || !adCopy || adCopy.length < 20) return
    setPolicyLoading(true)
    setPolicyError('')
    try {
      const res = await fetch('/api/check-policy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ url, adCopy }),
      })
      const data = await res.json()
      if (data.error) { setPolicyError(data.error); setPolicyLoading(false); return }
      setPolicyResult(data)
      setAdCopyToUse(data.recommendedAdCopy || adCopy)
      setShowPolicyPanel(true)
    } catch (e) {
      setPolicyError('Policy check failed')
    }
    setPolicyLoading(false)
  }

  const handleSubmit = async () => {
    if (!url) { setError('Please enter a landing page URL'); return }

    if (policyResult?.overallStatus === 'VIOLATION') {
      setError('Fix policy violations in your ad copy before personalizing.')
      return
    }

    setError('')
    setLoading(true)
    setCurrentStep(1)
    setResult(null)
    setShowPipelineWarning(true)

    for (let i = 1; i <= 5; i++) {
      await new Promise(r => setTimeout(r, 700))
      setCurrentStep(i)
    }

    try {
      const res = await fetch('/api/personalize', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          url,
          adCopy: adCopyToUse || adCopy,
          persona: selectedPersona,
          verifiedClaims: policyResult?.verifiedClaims || [],
        }),
      })
      const data = await res.json()
      if (data.error) { setError(data.error); setLoading(false); setCurrentStep(0); return }
      setResult(data)
      setActiveTab('personalized')
    } catch (e) {
      setError('Failed to connect. Please check your API key and try again.')
    }
    setLoading(false)
    setCurrentStep(0)
  }

  const downloadHtml = (html, suffix) => {
    const blob = new Blob([html], { type: 'text/html' })
    const a = document.createElement('a')
    a.href = URL.createObjectURL(blob)
    a.download = `morphr-${selectedPersona}${suffix || ''}.html`
    a.click()
  }

  const openPreview = () => {
    sessionStorage.setItem('morphr_preview', JSON.stringify({
      personalizedHtml: result.html,
      originalHtml: result.originalHtml || '',
      persona: selectedPersona,
      changes: result.changes || [],
      insights: result.insights || [],
      estimatedLift: result.estimatedLift || '',
    }))
    window.open('/preview', '_blank')
  }

  const overallCfg = policyResult ? OVERALL_CONFIG[policyResult.overallStatus] : null

  return (
    <>
      <Head><title>Morphr — Personalize</title></Head>
      <div className="noise min-h-screen">
        <Navbar />
        <div className="pt-20 max-w-7xl mx-auto px-6">

          {/* Header */}
          <div className="py-12 border-b border-brutal-sm">
            <div className="flex items-center gap-4 mb-3">
              <span className="tag tag-accent">PERSONALIZATION ENGINE</span>
              <span className="tag tag-paper">5-AGENT PIPELINE</span>
              {autoDetected && (
                <span className="tag" style={{ borderColor: '#44dd88', color: '#44dd88' }}>
                  AUTO-DETECTED: {autoDetected.toUpperCase()}
                </span>
              )}
            </div>
            <h1 className="font-display text-paper" style={{ fontSize: '4rem', letterSpacing: '-0.02em', lineHeight: 1 }}>
              PERSONALIZE ANY PAGE
            </h1>
          </div>

          <div className="grid lg:grid-cols-5 gap-8 py-12">
            {/* INPUT PANEL */}
            <div className="lg:col-span-2 space-y-5">

              {/* URL */}
              <div>
                <label className="font-mono text-xs uppercase tracking-widest mb-2 block" style={{ color: 'var(--muted)' }}>
                  Landing Page URL *
                </label>
                <input
                  className="input-brutal"
                  placeholder="https://yoursite.com/landing"
                  value={url}
                  onChange={e => setUrl(e.target.value)}
                />
              </div>

              {/* Ad Copy with live policy checker */}
              <div>
                <div className="flex items-center justify-between mb-2">
                  <label className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--muted)' }}>
                    Ad Copy <span style={{ color: 'var(--muted)', fontWeight: 400, textTransform: 'none' }}>(optional)</span>
                  </label>
                  <div className="flex items-center gap-2">
                    {policyLoading && (
                      <span className="font-mono text-xs" style={{ color: 'var(--muted)', fontSize: '0.6rem' }}>checking...</span>
                    )}
                    {policyResult && !policyLoading && (
                      <span className="font-mono text-xs" style={{ color: overallCfg?.color, fontSize: '0.65rem' }}>
                        {overallCfg?.label}
                      </span>
                    )}
                  </div>
                </div>
                <textarea
                  className="input-brutal resize-none"
                  rows={4}
                  placeholder="Paste your ad copy here. Morphr will verify every claim against the page and warn you about false or unverifiable statements."
                  value={adCopy}
                  onChange={e => setAdCopy(e.target.value)}
                  style={{
                    borderColor: policyResult
                      ? policyResult.overallStatus === 'SAFE' ? 'rgba(68,221,136,0.4)'
                        : policyResult.overallStatus === 'WARNING' ? 'rgba(255,204,68,0.4)'
                        : 'rgba(255,61,0,0.6)'
                      : 'rgba(245,240,232,0.15)'
                  }}
                />

                {/* Policy Results Panel (live pre-submit check) */}
                {policyResult && showPolicyPanel && (
                  <div className="mt-3 p-4 space-y-3" style={{
                    border: `1px solid ${overallCfg?.color}30`,
                    background: `${overallCfg?.color}06`,
                  }}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', background: overallCfg?.color }}></div>
                        <span className="font-mono text-xs font-medium" style={{ color: overallCfg?.color }}>
                          POLICY CHECK — {policyResult.overallStatus}
                        </span>
                      </div>
                      <button onClick={() => setShowPolicyPanel(false)} style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--muted)', fontSize: '0.7rem' }}>✕</button>
                    </div>

                    <p className="font-mono text-xs" style={{ color: 'var(--muted)' }}>{policyResult.summary}</p>

                    <div className="space-y-2">
                      {policyResult.claims?.map((claim, i) => {
                        const cfg = STATUS_CONFIG[claim.status]
                        return (
                          <div key={i} className="p-2" style={{ background: cfg.bg, border: `1px solid ${cfg.border}` }}>
                            <div className="flex items-start gap-2">
                              <span className="font-mono text-xs flex-shrink-0" style={{ color: cfg.color }}>{cfg.icon}</span>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="font-mono text-xs font-medium" style={{ color: 'var(--paper)' }}>"{claim.claim}"</span>
                                  <span className="tag" style={{ borderColor: cfg.border, color: cfg.color, fontSize: '0.55rem' }}>{cfg.label}</span>
                                </div>
                                <p className="font-mono text-xs" style={{ color: 'var(--muted)', fontSize: '0.65rem' }}>{claim.reason}</p>
                                {claim.pageEvidence && (
                                  <p className="font-mono text-xs mt-1" style={{ color: 'var(--muted)', fontSize: '0.6rem', fontStyle: 'italic' }}>
                                    Page says: "{claim.pageEvidence}"
                                  </p>
                                )}
                              </div>
                            </div>
                          </div>
                        )
                      })}
                    </div>

                    {policyResult.recommendedAdCopy && policyResult.overallStatus !== 'SAFE' && (
                      <div className="pt-2" style={{ borderTop: '1px solid rgba(245,240,232,0.08)' }}>
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-mono text-xs" style={{ color: '#44dd88' }}>✓ Suggested safe version:</p>
                          <button
                            onClick={() => { setAdCopy(policyResult.recommendedAdCopy); setAdCopyToUse(policyResult.recommendedAdCopy) }}
                            className="font-mono text-xs"
                            style={{ color: 'var(--accent)', background: 'none', border: 'none', cursor: 'pointer', textDecoration: 'underline' }}
                          >
                            Use this →
                          </button>
                        </div>
                        <p className="font-mono text-xs leading-relaxed p-2" style={{ color: 'var(--paper)', background: 'rgba(68,221,136,0.06)', border: '1px solid rgba(68,221,136,0.2)', fontSize: '0.7rem' }}>
                          {policyResult.recommendedAdCopy}
                        </p>
                      </div>
                    )}

                    {policyResult.verifiedClaims?.length > 0 && (
                      <div className="pt-2" style={{ borderTop: '1px solid rgba(245,240,232,0.08)' }}>
                        <p className="font-mono text-xs mb-2" style={{ color: '#44dd88' }}>
                          ✓ {policyResult.verifiedClaims.length} verified claim{policyResult.verifiedClaims.length !== 1 ? 's' : ''} will be used in personalization:
                        </p>
                        <div className="flex flex-wrap gap-1">
                          {policyResult.verifiedClaims.map((vc, i) => (
                            <span key={i} className="font-mono px-2 py-0.5" style={{ background: 'rgba(68,221,136,0.1)', border: '1px solid rgba(68,221,136,0.3)', color: '#44dd88', fontSize: '0.6rem' }}>
                              {vc}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}
              </div>

              {/* Persona Selector */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <label className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Target Persona</label>
                  {autoDetected && (
                    <span className="font-mono text-xs" style={{ color: '#44dd88' }}>✓ Auto-detected</span>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {PERSONAS.map(p => (
                    <button
                      key={p.id}
                      onClick={() => { setSelectedPersona(p.id); setAutoDetected(null) }}
                      className="p-3 text-left transition-all"
                      style={{
                        border: selectedPersona === p.id ? `2px solid ${p.color}` : '1px solid rgba(245,240,232,0.1)',
                        background: selectedPersona === p.id ? `${p.color}10` : 'transparent',
                        cursor: 'pointer',
                      }}
                    >
                      <span className="text-base block mb-1">{p.icon}</span>
                      <span className="font-mono text-xs font-medium block" style={{ color: selectedPersona === p.id ? p.color : 'var(--paper)' }}>{p.label}</span>
                      <span className="font-mono block mt-1" style={{ color: 'var(--muted)', fontSize: '0.6rem' }}>{p.desc}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* View Mode (after results) */}
              {result && (
                <div>
                  <label className="font-mono text-xs uppercase tracking-widest mb-2 block" style={{ color: 'var(--muted)' }}>View Mode</label>
                  <div className="flex gap-2">
                    <button onClick={() => setViewMode('tabs')} className="btn-ghost flex-1"
                      style={{ color: viewMode === 'tabs' ? 'var(--accent)' : 'var(--muted)', borderColor: viewMode === 'tabs' ? 'var(--accent)' : 'rgba(245,240,232,0.1)' }}>
                      Tabs
                    </button>
                    <button onClick={() => setViewMode('sidebyside')} className="btn-ghost flex-1"
                      style={{ color: viewMode === 'sidebyside' ? 'var(--accent)' : 'var(--muted)', borderColor: viewMode === 'sidebyside' ? 'var(--accent)' : 'rgba(245,240,232,0.1)' }}>
                      Side by Side
                    </button>
                  </div>
                </div>
              )}

              {error && (
                <div className="card-accent p-3">
                  <p className="font-mono text-xs" style={{ color: 'var(--accent)' }}>⚠ {error}</p>
                </div>
              )}

              <button
                onClick={handleSubmit}
                disabled={loading || policyResult?.overallStatus === 'VIOLATION'}
                className="btn-primary w-full justify-center"
                style={{
                  opacity: (loading || policyResult?.overallStatus === 'VIOLATION') ? 0.5 : 1,
                  cursor: (loading || policyResult?.overallStatus === 'VIOLATION') ? 'not-allowed' : 'pointer',
                }}
              >
                {loading ? 'Running Agents...' : policyResult?.overallStatus === 'VIOLATION' ? '✗ Fix Violations First' : 'Personalize This Page →'}
              </button>

              {policyResult?.overallStatus === 'VIOLATION' && (
                <p className="font-mono text-xs text-center" style={{ color: '#ff3d00' }}>
                  Your ad copy contains false or harmful claims. Fix them or use the suggested version above.
                </p>
              )}

              <div className="p-3" style={{ border: '1px solid rgba(245,240,232,0.1)', background: 'rgba(245,240,232,0.02)' }}>
                <p className="font-mono text-xs" style={{ color: 'var(--muted)' }}>
                  <span style={{ color: 'var(--accent)' }}>ℹ</span> Powered by Groq (Llama 3.3 70B) · Ad claims auto-verified against page
                </p>
              </div>
            </div>

            {/* OUTPUT PANEL */}
            <div className="lg:col-span-3">

              {/* Agent Pipeline */}
              {loading && (
                <div className="card p-6 mb-6">
                  <p className="font-mono text-xs uppercase tracking-widest mb-6" style={{ color: 'var(--muted)' }}>Agent Pipeline Running</p>
                  <div className="space-y-4">
                    {AGENT_STEPS.map(step => (
                      <div key={step.id} className="flex items-start gap-3">
                        <div style={{
                          width: '8px', height: '8px', borderRadius: '50%', marginTop: '4px', flexShrink: 0,
                          background: currentStep >= step.id ? 'var(--accent)' : 'rgba(245,240,232,0.15)',
                          animation: currentStep === step.id ? 'pulseDot 1.4s ease-in-out infinite' : 'none',
                        }}></div>
                        <div>
                          <p className="font-mono text-xs font-medium" style={{ color: currentStep >= step.id ? 'var(--paper)' : 'var(--muted)' }}>{step.name}</p>
                          <p className="font-mono text-xs mt-1" style={{ color: 'var(--muted)', fontSize: '0.65rem' }}>
                            {currentStep === step.id ? step.desc : currentStep > step.id ? '✓ Complete' : 'Waiting...'}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* SIDE BY SIDE VIEW */}
              {result && !loading && viewMode === 'sidebyside' && (
                <div>
                  {/* NEW: Policy warning banner from pipeline */}
                  {showPipelineWarning && (
                    <PolicyWarningBanner
                      policyCheck={result.policyCheck}
                      onDismiss={() => setShowPipelineWarning(false)}
                    />
                  )}

                  <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>
                    Original vs Personalized for {selectedPersona.toUpperCase()}
                  </p>
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="card">
                      <div className="p-3 border-b border-brutal-sm flex items-center justify-between">
                        <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>ORIGINAL</span>
                        <span className="tag tag-paper">BEFORE</span>
                      </div>
                      <div className="p-4 space-y-3">
                        {result.original && Object.entries(result.original).map(([key, val]) => (
                          <div key={key} style={{ borderLeft: '2px solid rgba(245,240,232,0.1)', paddingLeft: '0.75rem' }}>
                            <p className="font-mono mb-1" style={{ color: 'var(--muted)', fontSize: '0.6rem', textTransform: 'uppercase' }}>{key}</p>
                            <p className="font-mono text-xs" style={{ color: 'var(--paper)' }}>{val || '—'}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                    <div className="card" style={{ borderColor: 'rgba(255,61,0,0.2)' }}>
                      <div className="p-3 border-b border-brutal-sm flex items-center justify-between">
                        <span className="font-mono text-xs" style={{ color: 'var(--accent)' }}>PERSONALIZED</span>
                        <span className="tag tag-accent">AFTER</span>
                      </div>
                      <div className="p-4 space-y-3">
                        {result.personalized && Object.entries(result.personalized).map(([key, val]) => (
                          <div key={key} style={{ borderLeft: '2px solid var(--accent)', paddingLeft: '0.75rem' }}>
                            <p className="font-mono mb-1" style={{ color: 'var(--muted)', fontSize: '0.6rem', textTransform: 'uppercase' }}>{key}</p>
                            <p className="font-mono text-xs" style={{ color: 'var(--paper)' }}>{val || '—'}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                  {result.estimatedLift && (
                    <p className="font-mono text-xs mb-4 text-center" style={{ color: '#44dd88' }}>
                      Estimated conversion lift: {result.estimatedLift}
                    </p>
                  )}
                  <div className="grid grid-cols-2 gap-3">
                    <button onClick={() => downloadHtml(result.html, '-personalized')} className="btn-primary justify-center">
                      ↓ Download HTML
                    </button>
                    <button onClick={openPreview} className="btn-secondary justify-center">
                      ⊞ Visual Preview →
                    </button>
                  </div>
                </div>
              )}

              {/* TABS VIEW */}
              {result && !loading && viewMode === 'tabs' && (
                <div className="space-y-4">
                  {/* NEW: Policy warning banner from pipeline */}
                  {showPipelineWarning && (
                    <PolicyWarningBanner
                      policyCheck={result.policyCheck}
                      onDismiss={() => setShowPipelineWarning(false)}
                    />
                  )}

                  <div className="flex gap-0" style={{ borderBottom: '1px solid rgba(245,240,232,0.1)' }}>
                    {['original', 'personalized', 'diff', 'insights'].map(tab => (
                      <button key={tab} onClick={() => setActiveTab(tab)}
                        className="font-mono text-xs uppercase tracking-widest px-4 py-3 transition-all"
                        style={{
                          color: activeTab === tab ? 'var(--accent)' : 'var(--muted)',
                          background: 'transparent', cursor: 'pointer', border: 'none',
                          borderBottomWidth: '2px', borderBottomStyle: 'solid',
                          borderBottomColor: activeTab === tab ? 'var(--accent)' : 'transparent',
                        }}
                      >{tab}</button>
                    ))}
                  </div>

                  {activeTab === 'original' && (
                    <div className="card p-6">
                      <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>Original Content</p>
                      <div className="space-y-4">
                        {result.original && Object.entries(result.original).map(([key, val]) => (
                          <div key={key} style={{ borderLeft: '2px solid rgba(245,240,232,0.1)', paddingLeft: '1rem' }}>
                            <p className="font-mono text-xs mb-1" style={{ color: 'var(--muted)' }}>{key}</p>
                            <p className="font-mono text-sm" style={{ color: 'var(--paper)' }}>{val || '—'}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'personalized' && (
                    <div className="card p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <p className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--muted)' }}>Personalized for</p>
                        <span className="tag" style={{
                          borderColor: PERSONAS.find(p => p.id === selectedPersona)?.color,
                          color: PERSONAS.find(p => p.id === selectedPersona)?.color,
                        }}>{PERSONAS.find(p => p.id === selectedPersona)?.label}</span>
                        {result.estimatedLift && (
                          <span className="font-mono text-xs" style={{ color: '#44dd88' }}>Est. lift: {result.estimatedLift}</span>
                        )}
                      </div>
                      <div className="space-y-4">
                        {result.personalized && Object.entries(result.personalized).map(([key, val]) => (
                          <div key={key} style={{ borderLeft: '2px solid var(--accent)', paddingLeft: '1rem' }}>
                            <p className="font-mono text-xs mb-1" style={{ color: 'var(--muted)' }}>{key}</p>
                            <p className="font-mono text-sm" style={{ color: 'var(--paper)' }}>{val || '—'}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'diff' && (
                    <div className="card p-6">
                      <p className="font-mono text-xs uppercase tracking-widest mb-4" style={{ color: 'var(--muted)' }}>Changes Made</p>
                      {result.changes?.length > 0 ? (
                        <div className="space-y-6">
                          {result.changes.map((change, i) => (
                            <div key={i} className="space-y-2">
                              <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>{change.field}</span>
                              <div className="p-2 font-mono text-xs line-through" style={{ background: 'rgba(255,61,0,0.06)', borderLeft: '3px solid rgba(255,61,0,0.3)', color: 'var(--muted)' }}>{change.original}</div>
                              <div className="p-2 font-mono text-xs" style={{ background: 'rgba(68,221,136,0.06)', borderLeft: '3px solid rgba(68,221,136,0.3)', color: 'var(--paper)' }}>{change.updated}</div>
                              <p className="font-mono text-xs" style={{ color: 'var(--accent)', fontSize: '0.65rem' }}>→ {change.reason}</p>
                            </div>
                          ))}
                        </div>
                      ) : (
                        <p className="font-mono text-xs" style={{ color: 'var(--muted)' }}>No field-level changes recorded.</p>
                      )}
                    </div>
                  )}

                  {activeTab === 'insights' && (
                    <div className="space-y-3">
                      {result.insights?.length > 0 ? result.insights.map((insight, i) => (
                        <div key={i} className="card p-4 flex items-start gap-3">
                          <span className="font-mono text-xs mt-0.5" style={{ color: 'var(--accent)' }}>◈</span>
                          <p className="font-mono text-sm" style={{ color: 'var(--paper)' }}>{insight}</p>
                        </div>
                      )) : (
                        <p className="font-mono text-xs" style={{ color: 'var(--muted)' }}>No insights available.</p>
                      )}
                    </div>
                  )}

                  <div className="grid grid-cols-2 gap-3">
                    <button onClick={() => downloadHtml(result.html)} className="btn-primary justify-center">
                      ↓ Download HTML
                    </button>
                    <button onClick={openPreview} className="btn-secondary justify-center">
                      ⊞ Visual Preview →
                    </button>
                  </div>
                </div>
              )}

              {/* Empty State */}
              {!loading && !result && (
                <div className="card p-12 text-center" style={{ minHeight: '400px', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
                  <div className="font-display text-8xl mb-4" style={{ color: 'rgba(245,240,232,0.05)' }}>T</div>
                  <p className="font-mono text-xs mb-4" style={{ color: 'var(--muted)' }}>Enter a URL to begin personalization</p>
                  <div className="flex gap-2 flex-wrap justify-center mb-6">
                    {AGENT_STEPS.map(s => (
                      <span key={s.id} className="tag tag-paper" style={{ fontSize: '0.6rem' }}>{s.name}</span>
                    ))}
                  </div>
                  <div className="p-4 text-left w-full max-w-sm" style={{ border: '1px solid rgba(245,240,232,0.08)', background: 'rgba(245,240,232,0.02)' }}>
                    <p className="font-mono text-xs mb-3" style={{ color: 'var(--muted)' }}>Ad copy policy checker:</p>
                    <div className="space-y-2">
                      {[['✓ VERIFIED', '#44dd88', 'Claim confirmed by page'], ['⚠ WARNING', '#ffcc44', 'Claim not found on page'], ['✗ VIOLATION', '#ff3d00', 'Claim contradicts page']].map(([label, color, desc]) => (
                        <div key={label} className="flex items-center gap-2">
                          <span className="font-mono text-xs" style={{ color, fontSize: '0.65rem' }}>{label}</span>
                          <span className="font-mono text-xs" style={{ color: 'var(--muted)', fontSize: '0.6rem' }}>{desc}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}