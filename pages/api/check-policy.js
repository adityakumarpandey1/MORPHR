import Groq from 'groq-sdk'

const client = new Groq({ apiKey: process.env.GROQ_API_KEY })
const MODEL = 'openai/gpt-oss-120b'

function parseJSON(text) {
  const clean = text.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/i, '').trim()
  return JSON.parse(clean)
}

async function scrapePage(url) {
  const res = await fetch(url, {
    headers: { 'User-Agent': 'Mozilla/5.0 (compatible; Morphr/2.0)', 'Accept': 'text/html' },
    signal: AbortSignal.timeout(10000)
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return await res.text()
}

export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { url, adCopy } = req.body
  if (!url || !adCopy) return res.status(400).json({ error: 'URL and ad copy required' })

  if (!process.env.GROQ_API_KEY) {
    return res.status(500).json({ error: 'GROQ_API_KEY not configured' })
  }

  try {
    // Scrape the page
    let pageHtml = ''
    try {
      pageHtml = await scrapePage(url)
    } catch (e) {
      return res.status(400).json({ error: `Could not fetch URL: ${e.message}` })
    }

    // Run policy checker agent
    const msg = await client.chat.completions.create({
      model: MODEL,
    response_format: { type: 'json_object' },
      max_tokens: 1500,
      messages: [{
        role: 'user',
        content: `You are a strict advertising policy checker and fact-verifier for e-commerce.

Your job: Check every claim in the ad copy against the actual product page content.

Ad Copy to Check:
"${adCopy}"

Product Page HTML (first 8000 chars):
${pageHtml.substring(0, 8000)}

For each claim in the ad copy, determine:
- VERIFIED: The page explicitly confirms this claim
- WARNING: The page doesn't mention this claim (could be misleading)  
- VIOLATION: The page directly contradicts this claim (false advertising)

Also check for:
- Age-related claims targeting minors (under 18) → always VIOLATION
- Unrealistic delivery promises not mentioned on page → WARNING
- Price claims that don't match page → VIOLATION
- Feature claims not on page → WARNING
- Competitor comparisons that could be defamatory → WARNING
- Offensive or inappropriate content → VIOLATION

Also extract verified claims that ARE confirmed by the page — these should be used in personalization.

Return ONLY valid JSON, no markdown, no backticks:
{
  "claims": [
    {
      "claim": "exact claim from ad copy",
      "status": "VERIFIED|WARNING|VIOLATION",
      "reason": "why this status",
      "pageEvidence": "what the page says about this (or empty string)"
    }
  ],
  "verifiedClaims": ["only the verified claims as clean strings"],
  "overallStatus": "SAFE|WARNING|VIOLATION",
  "summary": "one sentence summary of the check result",
  "recommendedAdCopy": "rewritten ad copy using only verified claims, keeping the same style"
}`
      }]
    })

    const result = parseJSON(msg.choices[0].message.content)
    return res.status(200).json(result)

  } catch (e) {
    console.error('Policy check error:', e)
    return res.status(500).json({ error: `Policy check failed: ${e.message}` })
  }
}
