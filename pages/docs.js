import Head from 'next/head'
import { useState } from 'react'
import Navbar from '../components/Navbar'
import Footer from '../components/Footer'

const SECTIONS = [
  {
    id: 'quickstart',
    label: 'Quick Start',
    content: {
      title: 'Quick Start',
      body: `Get Morphr running locally in under 5 minutes.`,
      steps: [
        { title: '1. Clone the repository', code: 'git clone https://github.com/adityakumarpandey1/GhostWriter-UI\ncd GhostWriter-UI' },
        { title: '2. Install dependencies', code: 'npm install' },
        { title: '3. Set up environment', code: 'cp .env.example .env.local\n# Edit .env.local and add your ANTHROPIC_API_KEY' },
        { title: '4. Run development server', code: 'npm run dev\n# Open http://localhost:3000' },
      ]
    }
  },
  {
    id: 'architecture',
    label: 'Architecture',
    content: {
      title: '5-Agent Pipeline',
      body: 'Morphr runs a sequential + parallel agent pipeline on every personalization request.',
      agents: [
        { name: 'Agent 01 — Ad Analysis', desc: 'Extracts structured intent from ad copy or image using Claude Vision. Returns: intent, tone, audience, hooks, mainBenefit, cta, painPoints, keywords.', input: 'adCopy: string | adImageData: base64', output: 'AdAnalysis JSON' },
        { name: 'Agent 02 — Landing Page Parser', desc: 'Fetches and semantically parses the target URL. Identifies key content zones using HTML structure.', input: 'pageHtml: string', output: 'PageData JSON' },
        { name: 'Agent 03 — CRO Optimizer', desc: 'Uses 40+ CRO principles to plan which fields to change and why. Accounts for persona-specific messaging.', input: 'AdAnalysis + PageData + persona', output: 'CROPlan JSON' },
        { name: 'Agent 04 — Content Generator', desc: 'Writes new copy grounded in the original page. Never invents features. Aligns tone to ad and persona.', input: 'PageData + AdAnalysis + CROPlan', output: 'GeneratedContent JSON' },
        { name: 'Agent 05 — Validator', desc: 'Cross-checks each field. Reverts to original if hallucination or contradiction detected. Final safety layer.', input: 'Original + Generated + AdAnalysis', output: 'ValidationResult JSON' },
      ]
    }
  },
  {
    id: 'api',
    label: 'API Reference',
    content: {
      title: 'API Reference',
      body: 'Morphr exposes a simple REST API.',
      endpoints: [
        {
          method: 'POST',
          path: '/api/personalize',
          desc: 'Run the full 5-agent pipeline on a URL + ad creative.',
          body: `{
  "url": "https://yoursite.com/landing",  // required
  "adCopy": "Your ad text here",           // required if no image
  "adImageData": "base64string",           // optional
  "persona": "developer|founder|investor|marketer"
}`,
          response: `{
  "original": { "h1": "...", "h2": "...", "heroText": "...", "ctaText": "..." },
  "personalized": { "h1": "...", "h2": "...", "heroText": "...", "ctaText": "..." },
  "changes": [{ "field": "h1", "original": "...", "updated": "...", "reason": "..." }],
  "insights": ["insight1", "insight2"],
  "estimatedLift": "15-25%",
  "html": "<!DOCTYPE html>..."
}`
        },
        {
          method: 'POST',
          path: '/api/waitlist',
          desc: 'Join the Pro/Team waitlist.',
          body: `{
  "email": "you@example.com",
  "plan": "pro|team"
}`,
          response: `{
  "message": "You're on the list!",
  "position": 42
}`
        }
      ]
    }
  },
  {
    id: 'personas',
    label: 'Personas',
    content: {
      title: 'Persona System',
      body: 'Morphr supports 4 built-in personas. Each one shifts the tone, emphasis, and CTA of the rewritten page.',
      personas: [
        { id: 'developer', label: 'Developer', color: '#6699ff', desc: 'Wants technical depth. Emphasizes API docs, code examples, integration guides, and technical specs. CTAs lean toward "Read the Docs" or "View GitHub".' },
        { id: 'founder', label: 'Founder', color: '#ff7755', desc: 'Wants ROI and quick wins. Emphasizes time-saved, revenue impact, ease of setup. CTAs lean toward "Start Free" or "Book a Demo".' },
        { id: 'investor', label: 'Investor', color: '#ffcc44', desc: 'Wants market signals. Emphasizes market size, traction, team, defensibility. CTAs lean toward "See Metrics" or "Request Data Room".' },
        { id: 'marketer', label: 'Marketer', color: '#44dd88', desc: 'Wants conversion proof. Emphasizes case studies, channel fit, conversion rates, A/B test results. CTAs lean toward "See Results" or "Get the Playbook".' },
      ]
    }
  },
  {
    id: 'env',
    label: 'Environment',
    content: {
      title: 'Environment Variables',
      body: 'Configure Morphr with these environment variables in .env.local.',
      vars: [
        { key: 'ANTHROPIC_API_KEY', required: true, desc: 'Your Anthropic API key from console.anthropic.com. Required for all agent calls.' },
        { key: 'NEXT_PUBLIC_APP_URL', required: false, desc: 'Your deployment URL. Used for OG tags and share links. Defaults to http://localhost:3000.' },
      ]
    }
  }
]

export default function Docs() {
  const [active, setActive] = useState('quickstart')
  const section = SECTIONS.find(s => s.id === active)

  return (
    <>
      <Head><title>Morphr — Documentation</title></Head>
      <div className="noise min-h-screen">
        <Navbar />
        <div className="pt-20 max-w-7xl mx-auto px-6">

          <div className="py-12 border-b border-brutal-sm">
            <span className="tag tag-paper mb-3 inline-block">DOCUMENTATION</span>
            <h1 className="font-display text-paper" style={{ fontSize: '3.5rem', letterSpacing: '-0.02em', lineHeight: 1 }}>
              DEVELOPER<br /><span style={{ color: 'var(--accent)' }}>REFERENCE</span>
            </h1>
          </div>

          <div className="flex gap-12 py-12">
            {/* Sidebar */}
            <div className="w-48 flex-shrink-0 hidden md:block">
              <div className="sticky top-20 space-y-1">
                {SECTIONS.map(s => (
                  <button
                    key={s.id}
                    onClick={() => setActive(s.id)}
                    className="block w-full text-left font-mono text-xs uppercase tracking-widest py-2 px-3 transition-all"
                    style={{
                      color: active === s.id ? 'var(--accent)' : 'var(--muted)',
                      borderLeft: active === s.id ? '2px solid var(--accent)' : '2px solid transparent',
                      background: 'transparent',
                      cursor: 'pointer',
                      border: 'none',
                      borderLeftWidth: '2px',
                      borderLeftStyle: 'solid',
                      borderLeftColor: active === s.id ? 'var(--accent)' : 'transparent',
                    }}
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Content */}
            <div className="flex-1 max-w-3xl">
              <h2 className="font-display text-paper mb-3" style={{ fontSize: '2.5rem', letterSpacing: '-0.02em' }}>
                {section.content.title}
              </h2>
              <p className="font-mono text-sm mb-8" style={{ color: 'var(--muted)' }}>{section.content.body}</p>

              {/* Quick Start Steps */}
              {section.content.steps && section.content.steps.map(step => (
                <div key={step.title} className="mb-6">
                  <p className="font-mono text-xs uppercase tracking-widest mb-3" style={{ color: 'var(--muted)' }}>{step.title}</p>
                  <pre className="p-4 overflow-x-auto font-mono text-sm" style={{ background: 'rgba(245,240,232,0.04)', border: '1px solid rgba(245,240,232,0.1)', color: 'var(--paper)', lineHeight: 1.7 }}>
                    <code>{step.code}</code>
                  </pre>
                </div>
              ))}

              {/* Architecture Agents */}
              {section.content.agents && section.content.agents.map(agent => (
                <div key={agent.name} className="card p-5 mb-4">
                  <p className="font-mono text-sm font-medium mb-2" style={{ color: 'var(--accent)' }}>{agent.name}</p>
                  <p className="font-mono text-xs mb-4 leading-relaxed" style={{ color: 'var(--muted)' }}>{agent.desc}</p>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="font-mono text-xs mb-1" style={{ color: 'var(--muted)', fontSize: '0.65rem' }}>INPUT</p>
                      <code className="font-mono text-xs" style={{ color: 'var(--paper)' }}>{agent.input}</code>
                    </div>
                    <div>
                      <p className="font-mono text-xs mb-1" style={{ color: 'var(--muted)', fontSize: '0.65rem' }}>OUTPUT</p>
                      <code className="font-mono text-xs" style={{ color: 'var(--paper)' }}>{agent.output}</code>
                    </div>
                  </div>
                </div>
              ))}

              {/* API Endpoints */}
              {section.content.endpoints && section.content.endpoints.map(ep => (
                <div key={ep.path} className="mb-8">
                  <div className="flex items-center gap-3 mb-3">
                    <span className="tag tag-accent">{ep.method}</span>
                    <code className="font-mono text-sm" style={{ color: 'var(--paper)' }}>{ep.path}</code>
                  </div>
                  <p className="font-mono text-xs mb-4" style={{ color: 'var(--muted)' }}>{ep.desc}</p>
                  <p className="font-mono text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>Request Body</p>
                  <pre className="p-4 overflow-x-auto font-mono text-xs mb-4" style={{ background: 'rgba(245,240,232,0.04)', border: '1px solid rgba(245,240,232,0.1)', color: 'var(--paper)', lineHeight: 1.7 }}>
                    <code>{ep.body}</code>
                  </pre>
                  <p className="font-mono text-xs uppercase tracking-widest mb-2" style={{ color: 'var(--muted)' }}>Response</p>
                  <pre className="p-4 overflow-x-auto font-mono text-xs" style={{ background: 'rgba(245,240,232,0.04)', border: '1px solid rgba(245,240,232,0.1)', color: 'var(--paper)', lineHeight: 1.7 }}>
                    <code>{ep.response}</code>
                  </pre>
                </div>
              ))}

              {/* Personas */}
              {section.content.personas && section.content.personas.map(p => (
                <div key={p.id} className="card p-5 mb-4" style={{ borderLeft: `3px solid ${p.color}` }}>
                  <p className="font-mono text-sm font-medium mb-2" style={{ color: p.color }}>{p.label}</p>
                  <p className="font-mono text-xs leading-relaxed" style={{ color: 'var(--muted)' }}>{p.desc}</p>
                </div>
              ))}

              {/* Env Vars */}
              {section.content.vars && section.content.vars.map(v => (
                <div key={v.key} className="card p-5 mb-4">
                  <div className="flex items-center gap-3 mb-2">
                    <code className="font-mono text-sm" style={{ color: 'var(--accent)' }}>{v.key}</code>
                    {v.required && <span className="tag tag-accent" style={{ fontSize: '0.6rem' }}>REQUIRED</span>}
                  </div>
                  <p className="font-mono text-xs" style={{ color: 'var(--muted)' }}>{v.desc}</p>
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
