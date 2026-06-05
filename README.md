# Troopod v2.0 — AI Landing Page Personalization SaaS

A 5-agent AI system that analyzes your ad creative and rewrites any landing page in real-time for a specific visitor persona.

## Pages

| Route | Description |
|---|---|
| `/` | Marketing landing page |
| `/app` | Core personalization tool |
| `/compare` | Multi-persona side-by-side (4 personas at once) |
| `/dashboard` | Usage overview + quick actions |
| `/analytics` | Session history + agent performance |
| `/pricing` | Plans + waitlist |
| `/docs` | Developer documentation |
| `/changelog` | Feature history |

## Features

1. **URL-Based Personalization** — paste any public URL + ad copy → get a rewritten page
2. **5-Agent Pipeline** — Ad Analysis → Page Parser → CRO Optimizer → Content Generator → Validator
3. **Persona Detection** — Developer, Founder, Investor, Marketer
4. **Before/After Diff View** — see exactly what changed and why (CRO principle cited)
5. **Multi-Persona Compare** — run all 4 personas simultaneously, side by side
6. **Analytics Dashboard** — session history, persona distribution, agent success rates
7. **Ad Image Upload** — Claude Vision analyzes visual ad creatives
8. **HTML Download** — export the personalized page

## Quick Start

```bash
git clone <repo>
cd troopod
npm install
cp .env.example .env.local
# Add your ANTHROPIC_API_KEY to .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Environment Variables

```
ANTHROPIC_API_KEY=sk-ant-...        # Required — from console.anthropic.com
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

## Agent Pipeline

```
User Input (URL + Ad Copy/Image + Persona)
    │
    ├─► Agent 01: Ad Analysis Agent
    │       Extracts intent, tone, hooks, pain points from ad
    │
    ├─► Agent 02: Landing Page Parser  (runs in parallel with Agent 01)
    │       Fetches URL, extracts H1/H2/hero/CTA/value props
    │
    ▼
    Agent 03: CRO Optimization Agent
        Plans which fields to change + CRO principle for each
    │
    ▼
    Agent 04: Content Generation Agent
        Rewrites copy for the target persona
    │
    ▼
    Agent 05: Validation Agent
        Field-level approve/revert — prevents hallucinations
    │
    ▼
    Final Output: personalized JSON + HTML download
```

## Tech Stack

- **Framework**: Next.js 14 (Pages Router)
- **AI**: Anthropic Claude API (claude-opus-4-5)
- **Styling**: Tailwind CSS + custom editorial brutalist design
- **Fonts**: Bebas Neue (display), IBM Plex Mono, DM Sans
- **Deploy**: Vercel (zero config)

## Deploy to Vercel

```bash
npm i -g vercel
vercel
# Add ANTHROPIC_API_KEY in Vercel dashboard → Settings → Environment Variables
```
