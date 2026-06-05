import Head from 'next/head'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const CHANGELOG = [
  {
    version: 'v2.0.0',
    date: 'May 2025',
    tag: 'MAJOR',
    tagColor: 'var(--accent)',
    changes: [
      { type: 'new', text: 'Full SaaS rebuild — marketing site, dashboard, analytics, pricing, docs' },
      { type: 'new', text: 'Persona selector with 4 built-in personas (Developer, Founder, Investor, Marketer)' },
      { type: 'new', text: 'Before/after diff view with CRO principle attribution' },
      { type: 'new', text: 'Multi-persona side-by-side preview mode' },
      { type: 'new', text: 'Analytics dashboard with session history and agent performance metrics' },
      { type: 'new', text: 'Waitlist system for Pro and Team plans' },
      { type: 'improved', text: 'Agent pipeline now runs Ad Analysis + Page Parser in parallel (2x faster)' },
      { type: 'improved', text: 'Validation Agent now field-level (reverts individual fields, not entire output)' },
      { type: 'improved', text: 'Editorial brutalist UI — full redesign with IBM Plex Mono + Bebas Neue' },
    ]
  },
  {
    version: 'v1.2.0',
    date: 'April 2025',
    tag: 'FEATURE',
    tagColor: '#6699ff',
    changes: [
      { type: 'new', text: 'Ad image upload support via Claude Vision API' },
      { type: 'new', text: 'Animated agent step-by-step processing view' },
      { type: 'new', text: 'HTML download of personalized page' },
      { type: 'improved', text: 'CRO Optimization Agent now applies 40+ principles (up from 12)' },
      { type: 'fixed', text: 'Cheerio parser now handles sites with non-standard heading structures' },
    ]
  },
  {
    version: 'v1.1.0',
    date: 'March 2025',
    tag: 'FEATURE',
    tagColor: '#6699ff',
    changes: [
      { type: 'new', text: 'Content Generation Agent added as Agent 04' },
      { type: 'new', text: 'Validation Agent added as Agent 05 with hallucination prevention' },
      { type: 'improved', text: 'Ad Analysis Agent now extracts pain points and keywords' },
      { type: 'fixed', text: 'JSON parse errors on malformed Claude responses now handled gracefully' },
    ]
  },
  {
    version: 'v1.0.0',
    date: 'February 2025',
    tag: 'LAUNCH',
    tagColor: '#44dd88',
    changes: [
      { type: 'new', text: 'Initial release — 3-agent pipeline (Ad Analysis, Page Parser, CRO Optimizer)' },
      { type: 'new', text: 'URL-based landing page scraping via Cheerio' },
      { type: 'new', text: 'Side-by-side original vs personalized view' },
      { type: 'new', text: 'Built on Next.js 14 + Anthropic Claude API' },
    ]
  },
]

const TYPE_COLORS = {
  new: { color: '#44dd88', label: 'NEW' },
  improved: { color: '#6699ff', label: 'IMPROVED' },
  fixed: { color: '#ffcc44', label: 'FIXED' },
}

export default function Changelog() {
  return (
    <>
      <Head><title>Morphr — Changelog</title></Head>
      <div className="noise min-h-screen">
        <Navbar />
        <div className="pt-20 max-w-4xl mx-auto px-6">

          <div className="py-12 border-b border-brutal-sm">
            <span className="tag tag-paper mb-3 inline-block">CHANGELOG</span>
            <h1 className="font-display text-paper" style={{ fontSize: '3.5rem', letterSpacing: '-0.02em', lineHeight: 1 }}>
              WHAT'S<br /><span style={{ color: 'var(--accent)' }}>CHANGED.</span>
            </h1>
          </div>

          <div className="py-12 space-y-16">
            {CHANGELOG.map(release => (
              <div key={release.version} className="relative" style={{ borderLeft: '1px solid rgba(245,240,232,0.1)', paddingLeft: '2rem' }}>
                <div style={{ position: 'absolute', left: '-5px', top: '4px', width: '10px', height: '10px', background: 'var(--accent)', border: '2px solid var(--ink)' }}></div>

                <div className="flex items-center gap-3 mb-4">
                  <span className="font-display text-3xl" style={{ color: 'var(--paper)' }}>{release.version}</span>
                  <span className="tag" style={{ borderColor: release.tagColor, color: release.tagColor }}>{release.tag}</span>
                  <span className="font-mono text-xs" style={{ color: 'var(--muted)' }}>{release.date}</span>
                </div>

                <div className="space-y-3">
                  {release.changes.map((change, i) => {
                    const tc = TYPE_COLORS[change.type]
                    return (
                      <div key={i} className="flex items-start gap-3">
                        <span className="tag flex-shrink-0" style={{ borderColor: `${tc.color}40`, color: tc.color, fontSize: '0.6rem', marginTop: '2px' }}>{tc.label}</span>
                        <p className="font-mono text-xs leading-relaxed" style={{ color: 'var(--paper)' }}>{change.text}</p>
                      </div>
                    )
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
        <Footer />
      </div>
    </>
  )
}
