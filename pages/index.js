import Head from 'next/head'
import Link from 'next/link'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'
import { useState, useEffect } from 'react'

const TICKER_ITEMS = [
  'LANDING PAGE PERSONALIZATION', 'CRO OPTIMIZATION', '5-AGENT PIPELINE',
  'REAL-TIME REWRITES', 'PERSONA DETECTION', 'AD CREATIVE ANALYSIS',
  'CONVERSION INTELLIGENCE', 'BUILT WITH CLAUDE API', 'ZERO SETUP REQUIRED',
  'LANDING PAGE PERSONALIZATION', 'CRO OPTIMIZATION', '5-AGENT PIPELINE',
  'REAL-TIME REWRITES', 'PERSONA DETECTION', 'AD CREATIVE ANALYSIS',
]

const AGENTS = [
  { id: '01', name: 'Ad Analysis Agent', desc: 'Extracts intent, tone, audience hooks, and emotional triggers from your ad creative', color: '#ff3d00' },
  { id: '02', name: 'Landing Page Parser', desc: 'Identifies H1s, H2s, hero sections, CTAs and page structure semantically', color: '#0057ff' },
  { id: '03', name: 'CRO Optimization Agent', desc: 'Applies 40+ conversion principles to determine what to change and why', color: '#ff3d00' },
  { id: '04', name: 'Content Generation Agent', desc: 'Rewrites copy aligned to ad intent while preserving brand voice', color: '#0057ff' },
  { id: '05', name: 'Validation Agent', desc: 'Cross-checks outputs, prevents hallucinations, reverts bad changes automatically', color: '#ff3d00' },
]

const FEATURES = [
  {
    icon: '⟳',
    title: 'URL-Based Personalization',
    desc: 'Paste any public landing page URL. Morphr fetches, analyzes, and rewrites it for your specific ad creative in under 30 seconds.',
  },
  {
    icon: '◈',
    title: 'Persona Detection',
    desc: 'Automatically detects visitor personas — Developer, Founder, Investor, Marketer — from UTM params, referrer headers, and behavior signals.',
  },
  {
    icon: '⊞',
    title: 'Before/After Diff View',
    desc: 'See exactly what changed, why it changed, and which CRO principle triggered each edit. Full transparency on every rewrite.',
  },
  {
    icon: '◎',
    title: 'Multi-Persona Preview',
    desc: 'Generate 3 parallel versions of the same page — one per persona — and see how your message shifts for each audience.',
  },
  {
    icon: '⌘',
    title: 'Analytics Dashboard',
    desc: 'Track personalization sessions, persona distribution, conversion improvements, and agent performance over time.',
  },
  {
    icon: '✦',
    title: 'Embed Snippet (Pro)',
    desc: 'Drop one JS snippet on your site. Morphr runs server-side and rewrites your page before it ever hits the visitor\'s screen.',
  },
  {
    icon: '◻',
    title: 'Ad Image Upload',
    desc: 'Upload ad creatives directly. Claude Vision analyzes the visual — color, copy, emotion, CTA — and aligns your landing page to match.',
  },
  {
    icon: '⊕',
    title: 'API Access (Pro)',
    desc: 'Full REST API to integrate Morphr into your marketing stack, CI/CD pipeline, or custom dashboard.',
  },
]

const STATS = [
  { value: '2.1×', label: 'avg. conversion lift' },
  { value: '< 30s', label: 'time to personalize' },
  { value: '5', label: 'agents per pipeline' },
  { value: '40+', label: 'CRO principles applied' },
]

export default function Home() {
  const [activeAgent, setActiveAgent] = useState(0)

  useEffect(() => {
    const t = setInterval(() => setActiveAgent(a => (a + 1) % AGENTS.length), 2000)
    return () => clearInterval(t)
  }, [])

  return (
    <>
      <Head>
        <title>Morphr — AI Landing Page Personalization</title>
        <meta name="description" content="5-agent AI system that personalizes any landing page in real-time. Match your ad creative to your landing page automatically." />
        <link rel="icon" href="data:image/svg+xml,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'><rect width='100' height='100' fill='%23ff3d00'/><text y='.9em' font-size='90' font-family='serif'>T</text></svg>" />
      </Head>

      <div className="noise grid-lines min-h-screen">
        <Navbar />

        {/* HERO */}
        <section className="pt-32 pb-20 px-6 max-w-7xl mx-auto">
          <div className="max-w-5xl">
            <div className="flex items-center gap-3 mb-8">
              <span className="tag tag-accent">AI-POWERED CRO ENGINE</span>
              <span className="tag tag-paper">5-AGENT ARCHITECTURE</span>
            </div>

            <h1 className="font-display text-paper leading-none mb-8" style={{ fontSize: 'clamp(4rem, 12vw, 10rem)', letterSpacing: '-0.02em' }}>
              YOUR AD<br />
              <span style={{ color: 'var(--accent)' }}>DESERVES</span><br />
              A MATCHING<br />PAGE
            </h1>

            <div className="grid md:grid-cols-2 gap-12 mb-12">
              <p className="font-sans text-lg leading-relaxed" style={{ color: 'var(--muted)' }}>
                Morphr analyzes your ad creative and rewrites your landing page in real-time using a 5-agent pipeline. No rules. No templates. Pure AI-driven conversion intelligence.
              </p>
              <div className="space-y-3">
                {['Paste a landing page URL', 'Upload your ad creative', '5 agents run in parallel', 'Get a personalized page in 30s'].map((step, i) => (
                  <div key={i} className="flex items-center gap-3">
                    <span className="font-mono text-xs" style={{ color: 'var(--accent)' }}>0{i + 1}</span>
                    <span className="font-mono text-sm" style={{ color: 'var(--paper)' }}>{step}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <Link href="/app" className="btn-primary text-sm no-underline" style={{ fontSize: '0.85rem', padding: '1rem 2rem' }}>
                Try It Free — No Signup →
              </Link>
              <Link href="/docs" className="btn-secondary text-sm no-underline" style={{ fontSize: '0.85rem', padding: '1rem 2rem' }}>
                View Docs
              </Link>
            </div>
          </div>
        </section>

        {/* TICKER */}
        <div style={{ borderTop: '1px solid rgba(245,240,232,0.08)', borderBottom: '1px solid rgba(245,240,232,0.08)', background: 'rgba(255,61,0,0.04)' }} className="py-3 overflow-hidden">
          <div className="ticker-wrap">
            <div className="ticker-content font-mono text-xs tracking-widest uppercase" style={{ color: 'var(--muted)' }}>
              {TICKER_ITEMS.map((item, i) => (
                <span key={i} className="mx-8">{item} <span style={{ color: 'var(--accent)' }}>✦</span></span>
              ))}
            </div>
          </div>
        </div>

        {/* STATS */}
        <section className="py-20 px-6 max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-px" style={{ border: '1px solid rgba(245,240,232,0.1)', background: 'rgba(245,240,232,0.1)' }}>
            {STATS.map(s => (
              <div key={s.label} className="p-8 text-center" style={{ background: 'var(--ink)' }}>
                <div className="font-display text-5xl mb-2" style={{ color: 'var(--accent)' }}>{s.value}</div>
                <div className="font-mono text-xs uppercase tracking-widest" style={{ color: 'var(--muted)' }}>{s.label}</div>
              </div>
            ))}
          </div>
        </section>

        {/* 5 AGENTS */}
        <section className="py-20 px-6 max-w-7xl mx-auto">
          <div className="mb-16">
            <span className="tag tag-paper mb-4 inline-block">THE PIPELINE</span>
            <h2 className="font-display text-paper" style={{ fontSize: 'clamp(3rem, 7vw, 6rem)', letterSpacing: '-0.02em', lineHeight: 1 }}>
              5 AGENTS.<br /><span style={{ color: 'var(--accent)' }}>ONE GOAL.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-5 gap-4">
            {AGENTS.map((agent, i) => (
              <div
                key={agent.id}
                className="p-5 cursor-pointer transition-all duration-300"
                style={{
                  border: activeAgent === i ? `2px solid ${agent.color}` : '1px solid rgba(245,240,232,0.1)',
                  background: activeAgent === i ? `rgba(${agent.color === '#ff3d00' ? '255,61,0' : '0,87,255'},0.06)` : 'transparent',
                }}
                onMouseEnter={() => setActiveAgent(i)}
              >
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs" style={{ color: agent.color }}>{agent.id}</span>
                  <div className="agent-dot" style={{ background: activeAgent === i ? agent.color : 'rgba(245,240,232,0.2)' }}></div>
                </div>
                <h3 className="font-mono text-sm font-medium mb-3" style={{ color: 'var(--paper)', lineHeight: 1.3 }}>{agent.name}</h3>
                <p className="font-mono text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>{agent.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* FEATURES */}
        <section className="py-20 px-6 max-w-7xl mx-auto">
          <div className="mb-16">
            <span className="tag tag-paper mb-4 inline-block">FEATURES</span>
            <h2 className="font-display text-paper" style={{ fontSize: 'clamp(3rem, 7vw, 6rem)', letterSpacing: '-0.02em', lineHeight: 1 }}>
              EVERYTHING<br />YOU NEED<br /><span style={{ color: 'var(--accent)' }}>TO CONVERT.</span>
            </h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-px" style={{ background: 'rgba(245,240,232,0.06)' }}>
            {FEATURES.map(f => (
              <div key={f.title} className="p-6 group cursor-default" style={{ background: 'var(--ink)' }}>
                <div className="text-2xl mb-4" style={{ color: 'var(--accent)' }}>{f.icon}</div>
                <h3 className="font-mono text-sm font-medium mb-3" style={{ color: 'var(--paper)' }}>{f.title}</h3>
                <p className="font-mono text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>{f.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-20 px-6 max-w-7xl mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            <div>
              <span className="tag tag-paper mb-4 inline-block">HOW IT WORKS</span>
              <h2 className="font-display text-paper mb-8" style={{ fontSize: 'clamp(2.5rem, 5vw, 4.5rem)', letterSpacing: '-0.02em', lineHeight: 1 }}>
                PASTE URL.<br /><span style={{ color: 'var(--accent)' }}>GET RESULTS.</span>
              </h2>
              <p className="font-mono text-sm leading-relaxed mb-8" style={{ color: 'var(--muted)' }}>
                No code. No integrations. No setup. Just paste a URL, upload your ad creative, and watch 5 AI agents transform your landing page.
              </p>
              <Link href="/app" className="btn-primary no-underline">Try It Now →</Link>
            </div>

            <div className="space-y-0">
              {[
                { step: '01', title: 'Paste landing page URL', sub: 'Any publicly accessible page works' },
                { step: '02', title: 'Upload ad creative or paste copy', sub: 'Image or text — Claude handles both' },
                { step: '03', title: '5 agents analyze in parallel', sub: 'Ad intent → Page structure → CRO → Content → Validation' },
                { step: '04', title: 'Download personalized HTML', sub: 'Or embed via our JS snippet (Pro)' },
              ].map((item, i) => (
                <div key={i} className="pipeline-step py-5" style={{ borderLeft: '1px solid rgba(245,240,232,0.1)', paddingLeft: '2rem', marginLeft: '0.5rem', position: 'relative' }}>
                  <div style={{
                    position: 'absolute', left: '-5px', top: '1.5rem',
                    width: '10px', height: '10px', background: 'var(--accent)',
                    border: '2px solid var(--ink)'
                  }}></div>
                  <span className="font-mono text-xs mb-1 block" style={{ color: 'var(--accent)' }}>STEP {item.step}</span>
                  <h4 className="font-mono text-sm font-medium mb-1" style={{ color: 'var(--paper)' }}>{item.title}</h4>
                  <p className="font-mono text-xs" style={{ color: 'var(--muted)' }}>{item.sub}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="py-32 px-6">
          <div className="max-w-4xl mx-auto text-center">
            <span className="tag tag-accent mb-8 inline-block">START TODAY</span>
            <h2 className="font-display text-paper mb-8" style={{ fontSize: 'clamp(3.5rem, 9vw, 8rem)', letterSpacing: '-0.02em', lineHeight: 0.9 }}>
              STOP LOSING<br />
              <span style={{ color: 'var(--accent)' }}>97%</span><br />
              OF VISITORS
            </h2>
            <p className="font-mono text-sm mb-12 max-w-lg mx-auto" style={{ color: 'var(--muted)' }}>
              Every visitor who bounces is a visitor your ad budget paid for. Morphr makes your landing page speak directly to each one.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link href="/app" className="btn-primary no-underline" style={{ fontSize: '0.9rem', padding: '1.2rem 2.5rem' }}>
                Try Free — No Card Required →
              </Link>
              <Link href="/pricing" className="btn-secondary no-underline" style={{ fontSize: '0.9rem', padding: '1.2rem 2.5rem' }}>
                View Pricing
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </>
  )
}
