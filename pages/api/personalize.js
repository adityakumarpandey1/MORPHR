import Groq from 'groq-sdk'

const client = new Groq({ apiKey: process.env.GROQ_API_KEY })
const MODEL = 'openai/gpt-oss-120b'

// ── JSON helper ───────────────────────────────────────────────────────────────
function parseJSON(text) {
  const clean = text
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim()
  return JSON.parse(clean)
}

// ── Persona profiles ──────────────────────────────────────────────────────────
const PERSONA_CONTEXT = {
  developer: {
    goals: 'Wants API docs, code examples, technical specs, SDKs, integration guides, GitHub links. Cares about reliability, uptime, developer experience.',
    language: 'Technical, precise, no fluff. Uses terms like API, SDK, integration, open source, docs.',
    cta: 'Read the Docs, View on GitHub, Try the API, Start Building',
    painPoints: 'Poor documentation, complex setup, no code examples, vendor lock-in',
  },
  founder: {
    goals: 'Wants ROI, time to value, how fast they can ship, cost savings, competitive edge. Cares about speed and outcomes.',
    language: 'Direct, outcome-focused. Uses terms like grow, ship faster, save time, revenue, scale.',
    cta: 'Start Free, Book a Demo, Get Started Today, See Pricing',
    painPoints: 'Slow time to market, high costs, complex tools, no clear ROI',
  },
  investor: {
    goals: 'Wants market size, traction, team credibility, defensibility, growth metrics, business model.',
    language: 'Data-driven, market-focused. Uses terms like TAM, growth rate, retention, ARR, market leader.',
    cta: 'See Metrics, Request Data Room, View Traction, Meet the Team',
    painPoints: 'Lack of traction data, unclear business model, small market, weak team signals',
  },
  marketer: {
    goals: 'Wants conversion proof, case studies, channel fit, A/B test results, creative inspiration.',
    language: 'Results-oriented, benefit-heavy. Uses terms like conversion rate, CTR, ROAS, campaign, audience.',
    cta: 'See Results, Get the Playbook, View Case Studies, Improve Conversions',
    painPoints: 'Low conversion rates, poor message-market fit, no social proof, weak CTAs',
  },
}

// ── Agent 0: Policy Check ─────────────────────────────────────────────────────
async function runPolicyCheckAgent(adCopy, pageHtml) {
  if (!adCopy || adCopy.trim().length < 3) return null

  const msg = await client.chat.completions.create({
    model: MODEL,
    response_format: { type: 'json_object' },
    max_tokens: 600,
    messages: [{
      role: 'user',
      content: `You are a policy verification agent. Check if the ad copy claim is supported by the landing page.

Ad Copy Claim: "${adCopy}"
Landing Page HTML (first 5000 chars): ${pageHtml.substring(0, 5000)}

Carefully check if every specific claim in the ad copy (delivery time, discount %, free shipping, guarantees, availability, pricing) is actually mentioned or supported anywhere on the page.

Return ONLY valid JSON, no markdown, no backticks:
{
  "hasConflict": true or false,
  "conflictType": "delivery | pricing | availability | guarantee | other | none",
  "adClaim": "what the ad is claiming in plain English",
  "pageClaim": "what the page actually says about this, or 'not mentioned on page'",
  "warning": "clear human-readable warning if hasConflict is true, e.g. 'Ad claims 1 day delivery but the page shows 5-7 business days shipping. This may mislead customers.' — null if no conflict",
  "severity": "high | medium | low | none"
}`
    }]
  })
  return parseJSON(msg.choices[0].message.content)
}

// ── Agent 1: Ad Analysis ──────────────────────────────────────────────────────
async function runAdAnalysisAgent(adCopy, verifiedClaims) {
  const claimsContext = verifiedClaims?.length
    ? `\n\nPRE-VERIFIED CLAIMS (confirmed true by the product page — you MUST include these in the output):\n${verifiedClaims.map(c => `- ${c}`).join('\n')}`
    : ''
  const msg = await client.chat.completions.create({
    model: MODEL,
    response_format: { type: 'json_object' },
    max_tokens: 800,
    messages: [{
      role: 'user',
      content: `You are an expert ad analyst. Analyze this ad copy and extract structured intent.

Ad Copy: "${adCopy || 'No ad copy provided — infer from the landing page context'}"${claimsContext}

Return ONLY valid JSON, no markdown, no backticks:
{
  "intent": "primary goal of the ad in one sentence",
  "tone": "emotional tone",
  "audience": "who this ad is targeting",
  "hooks": ["main emotional hook", "secondary hook"],
  "mainBenefit": "the single biggest benefit being promised",
  "cta": "implied call to action",
  "painPoints": ["pain being addressed 1", "pain being addressed 2"],
  "keywords": ["key1", "key2", "key3", "key4"]
}`
    }]
  })
  return parseJSON(msg.choices[0].message.content)
}

// ── Agent 2: Landing Page Parser ──────────────────────────────────────────────
async function runParserAgent(pageHtml) {
  const msg = await client.chat.completions.create({
    model: MODEL,
    response_format: { type: 'json_object' },
    max_tokens: 1200,
    messages: [{
      role: 'user',
      content: `You are an expert landing page analyst. Extract the key content from this HTML.

HTML: ${pageHtml.substring(0, 6000)}

Find: main heading (h1), subheading (h2), hero body text, primary CTA button text, and value propositions.
If a field is missing, infer it from page context.

Return ONLY valid JSON, no markdown, no backticks:
{
  "h1": "main headline text",
  "h2": "sub headline",
  "heroText": "hero section body copy",
  "ctaText": "primary CTA button text",
  "valueProps": ["value prop 1", "value prop 2", "value prop 3"],
  "targetAudience": "who this page is for",
  "product": "what product or service is this",
  "tone": "current tone of the page"
}`
    }]
  })
  return parseJSON(msg.choices[0].message.content)
}

// ── Agent 3: CRO Optimization ─────────────────────────────────────────────────
async function runCROAgent(adAnalysis, pageData, persona) {
  const pc = PERSONA_CONTEXT[persona] || PERSONA_CONTEXT.founder
  const msg = await client.chat.completions.create({
    model: MODEL,
    response_format: { type: 'json_object' },
    max_tokens: 1200,
    messages: [{
      role: 'user',
      content: `You are a world-class CRO expert specializing in persona-based landing page optimization.

Ad Analysis: ${JSON.stringify(adAnalysis)}
Current Page: ${JSON.stringify(pageData)}
Target Persona: ${persona}

PERSONA PROFILE for ${persona.toUpperCase()}:
- Goals: ${pc.goals}
- Language style: ${pc.language}
- Best CTAs: ${pc.cta}
- Pain points: ${pc.painPoints}

Plan specific rewrites so this page resonates deeply with the ${persona} persona while matching the ad message.

Return ONLY valid JSON, no markdown, no backticks:
{
  "changes": [
    {"field": "h1", "reason": "specific CRO principle and persona reasoning", "priority": "high"},
    {"field": "h2", "reason": "why h2 needs to change for this persona", "priority": "high"},
    {"field": "heroText", "reason": "why body copy needs to change", "priority": "medium"},
    {"field": "ctaText", "reason": "why CTA needs to change for this persona", "priority": "high"}
  ],
  "personaInsights": [
    "specific insight about what ${persona}s care about on this page",
    "specific language or framing that will resonate with ${persona}s",
    "specific objection ${persona}s will have that the page must address"
  ],
  "estimatedLift": "X-Y%"
}`
    }]
  })
  return parseJSON(msg.choices[0].message.content)
}

// ── Agent 4: Content Generation ───────────────────────────────────────────────
// FIX: adCopy is now explicitly passed and injected into the prompt
async function runContentAgent(pageData, adAnalysis, croplan, persona, adCopy) {
  const pc = PERSONA_CONTEXT[persona] || PERSONA_CONTEXT.founder
  const msg = await client.chat.completions.create({
    model: MODEL,
    response_format: { type: 'json_object' },
    max_tokens: 1500,
    messages: [{
      role: 'user',
      content: `You are a world-class conversion copywriter. Rewrite this landing page for the ${persona.toUpperCase()} persona.

Original Page: ${JSON.stringify(pageData)}
Ad Analysis: ${JSON.stringify(adAnalysis)}
CRO Plan: ${JSON.stringify(croplan)}
Raw Ad Copy (MUST reflect this angle and any specific claims like delivery time, pricing, or offers in the rewrite): "${adCopy || ''}"

CRITICAL PERSONA RULES for ${persona.toUpperCase()}:
- Their goals: ${pc.goals}
- Write in this style: ${pc.language}
- Use CTAs like: ${pc.cta}
- Address these pains: ${pc.painPoints}

WRITING RULES:
- The h1 MUST speak directly to the ${persona} primary goal
- The h2 MUST address their biggest pain point
- The heroText MUST promise the outcome they care most about
- The heroText MUST naturally incorporate any specific offer or claim from the Raw Ad Copy (e.g. "1 day delivery", discounts, free shipping)
- The ctaText MUST use language natural to a ${persona}
- Each value prop MUST be framed from the ${persona} perspective
- DO NOT copy the original text, rewrite it completely for this persona
- Ground everything in the original product, do not invent features

Return ONLY valid JSON, no markdown, no backticks:
{
  "h1": "completely rewritten headline for ${persona}",
  "h2": "completely rewritten subheadline for ${persona}",
  "heroText": "completely rewritten body text 2-3 sentences for ${persona}, incorporating ad copy claims",
  "ctaText": "CTA text natural for a ${persona}",
  "valueProps": ["prop framed for ${persona}", "prop framed for ${persona}", "prop framed for ${persona}"]
}`
    }]
  })
  return parseJSON(msg.choices[0].message.content)
}

// ── Agent 5: Validation ───────────────────────────────────────────────────────
async function runValidationAgent(original, generated, adAnalysis) {
  const msg = await client.chat.completions.create({
    model: MODEL,
    response_format: { type: 'json_object' },
    max_tokens: 800,
    messages: [{
      role: 'user',
      content: `You are a validation agent. Check if rewrites are accurate and grounded.

Original: ${JSON.stringify(original)}
Generated: ${JSON.stringify(generated)}
Ad: ${JSON.stringify(adAnalysis)}

APPROVE if the field is well-written, relevant, and grounded in the original product.
REVERT only if the field invents features, is empty, or is completely nonsensical.
Default to APPROVE when in doubt.

Return ONLY valid JSON, no markdown, no backticks:
{
  "h1": {"action": "APPROVE", "reason": "brief reason"},
  "h2": {"action": "APPROVE", "reason": "brief reason"},
  "heroText": {"action": "APPROVE", "reason": "brief reason"},
  "ctaText": {"action": "APPROVE", "reason": "brief reason"},
  "valueProps": {"action": "APPROVE", "reason": "brief reason"}
}`
    }]
  })
  return parseJSON(msg.choices[0].message.content)
}

// ── Scraper ───────────────────────────────────────────────────────────────────
async function scrapePage(url) {
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
      'Accept': 'text/html,application/xhtml+xml',
      'Accept-Language': 'en-US,en;q=0.9',
    },
    signal: AbortSignal.timeout(12000)
  })
  if (!res.ok) throw new Error(`HTTP ${res.status}`)
  return await res.text()
}

// ── HTML Injector ─────────────────────────────────────────────────────────────
// ── HTML Injector ─────────────────────────────────────────────────────────────

function injectIntoOriginalPage(pageHtml, final, pageData, persona, baseUrl) {
  let html = pageHtml

  // Base URL support
  const baseTag = `<base href="${baseUrl}">`
  html = html.replace(/(<head[^>]*>)/i, `$1\n${baseTag}`)

  // Remove CSP blocks
  html = html.replace(/<meta[^>]*content-security-policy[^>]*>/gi, '')

  const payload = JSON.stringify({
    h1: final.h1 || '',
    h2: final.h2 || '',
    heroText: final.heroText || '',
    ctaText: final.ctaText || '',
    valueProps: final.valueProps || [],
    persona: persona || 'visitor',
  })

  const injectedScript = `
<script id="morphr-payload" type="application/json">
${payload}
</script>

<style>

.morphr-banner {
  background: linear-gradient(90deg,#ff3d00,#ff6a00);
  color: white;
  padding: 14px;
  text-align: center;
  font-weight: 700;
  font-size: 15px;
  letter-spacing: 0.02em;
  position: relative;
  z-index: 999999;
}

.morphr-badge {
  position: fixed;
  bottom: 20px;
  right: 20px;
  z-index: 2147483647;
  background: #0a0a0a;
  color: #ff3d00;
  padding: 10px 16px;
  font-family: monospace;
  font-size: 12px;
  border: 1px solid #ff3d00;
  box-shadow: 0 0 20px rgba(255,61,0,0.4);
  border-radius: 4px;
  letter-spacing: 0.1em;
}

.morphr-highlight-cta {
  background: #ff3d00 !important;
  color: white !important;
  font-weight: 700 !important;
  border: none !important;
  box-shadow: 0 0 18px rgba(255,61,0,0.4) !important;
}

.morphr-hero-copy p {
  font-size: 16px;
  line-height: 1.7;
}

</style>

<script>
(function () {

  let applied = false;

  function safeSetText(el, text) {
    if (!el || !text) return;
    el.innerText = text;
  }

  function safeSetHTML(el, html) {
    if (!el || !html) return;
    el.innerHTML = html;
  }

  function isJunk(el) {
    if (!el) return true;
    const junkPattern = /cookie|consent|gdpr|privacy-banner|modal|popup|newsletter|nav|footer|header-menu/i;
    let node = el;
    let depth = 0;
    while (node && depth < 6) {
      const cls = (node.className && typeof node.className === 'string') ? node.className : '';
      const id = node.id || '';
      if (junkPattern.test(cls) || junkPattern.test(id)) return true;
      node = node.parentElement;
      depth++;
    }
    return false;
  }

  function bestMatch(selectorList) {
    for (const sel of selectorList) {
      const nodes = Array.from(document.querySelectorAll(sel));
      const clean = nodes.filter(n => !isJunk(n) && n.textContent.trim().length > 0);
      if (clean.length) return clean[0];
    }
    return null;
  }

  function longestParagraph() {
    const candidates = Array.from(document.querySelectorAll('p'))
      .filter(p => !isJunk(p) && p.textContent.trim().length > 20)
      .sort((a, b) => b.textContent.trim().length - a.textContent.trim().length);
    return candidates[0] || null;
  }

  function bestButton() {
    const candidates = Array.from(document.querySelectorAll('button, a.btn, a[class*="button"]'))
      .filter(b => !isJunk(b) && !/accept|manage cookies|reject|decline|preferences/i.test(b.textContent));
    return candidates[0] || null;
  }

  function applyRewrites() {

    const payloadEl = document.getElementById('morphr-payload');

    if (!payloadEl) return;

    let data;

    try {
      data = JSON.parse(payloadEl.textContent);
    } catch (e) {
      console.error('[Morphr] JSON parse failed');
      return;
    }

    let rewriteCount = 0;

    // =====================================================
    // HERO TITLE
    // =====================================================

    const heroTitle = bestMatch([
      '.product__title',
      '.product-title',
      '[class*="title"]',
      'h1'
    ]);

    if (heroTitle && data.h1) {
      safeSetText(heroTitle, data.h1);
      rewriteCount++;
    }

    // =====================================================
    // SUBTITLE
    // =====================================================

    const subtitle = bestMatch([
      '.product__subtitle',
      '[class*="subtitle"]',
      'h2'
    ]);

    if (subtitle && data.h2) {
      safeSetText(subtitle, data.h2);
      rewriteCount++;
    }

    // =====================================================
    // DESCRIPTION
    // =====================================================

    const description =
      bestMatch([
        '.product__description',
        '.rte',
        '.product-description',
        '[class*="description"]'
      ]) || longestParagraph();

    if (description && data.heroText) {

      safeSetHTML(description, \`
        <div class="morphr-hero-copy">
          <p>\${data.heroText}</p>
        </div>
      \`);

      rewriteCount++;
    }

    // =====================================================
    // CTA BUTTON
    // =====================================================

    const cta =
      bestMatch([
        '.product-form__submit',
        '.add-to-cart',
        '[name="add"]',
        'button[type="submit"]',
        '.btn-primary'
      ]) || bestButton();

    if (cta && data.ctaText) {

      safeSetText(cta, data.ctaText);

      cta.classList.add('morphr-highlight-cta');

      rewriteCount++;
    }

    // =====================================================
    // VALUE PROPS
    // =====================================================

    const bulletContainer =
      document.querySelector('.product-benefits') ||
      document.querySelector('.product__description ul') ||
      document.querySelector('.rte ul') ||
      document.querySelector('ul');

    if (
      bulletContainer &&
      data.valueProps &&
      data.valueProps.length > 0
    ) {

      bulletContainer.innerHTML = data.valueProps
        .map(item => \`
          <li style="
            margin-bottom:12px;
            line-height:1.6;
            font-weight:500;
          ">
            ✦ \${item}
          </li>
        \`)
        .join('');

      rewriteCount++;
    }

    // =====================================================
    // TOP BANNER
    // =====================================================

    if (!document.getElementById('morphr-banner')) {

      const banner = document.createElement('div');

      banner.id = 'morphr-banner';
      banner.className = 'morphr-banner';

      banner.innerHTML = \`
        ✦ Personalized for \${data.persona.toUpperCase()}
      \`;

      document.body.prepend(banner);

      rewriteCount++;
    }

    // =====================================================
    // FLOATING BADGE
    // =====================================================

    if (!document.getElementById('morphr-badge')) {

      const badge = document.createElement('div');

      badge.id = 'morphr-badge';
      badge.className = 'morphr-badge';

      badge.innerHTML = \`
        ✦ \${data.persona.toUpperCase()} MODE
      \`;

      document.body.appendChild(badge);

      rewriteCount++;
    }

    // =====================================================
    // PAGE TITLE
    // =====================================================

    if (data.h1) {
      document.title = data.h1 + ' — Morphr';
    }

    console.log(
      '[Morphr] Applied',
      rewriteCount,
      'rewrites for',
      data.persona
    );

    if (rewriteCount > 0) {
      applied = true;
    }
  }

  // Initial run
  applyRewrites();

  // DOM loaded
  document.addEventListener(
    'DOMContentLoaded',
    applyRewrites
  );

  // Hydration protection
  const observer = new MutationObserver(() => {
    if (!applied) {
      applyRewrites();
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true
  });

  // Retry intervals
  [500,1000,1500,2500,4000].forEach(ms => {
    setTimeout(() => {
      if (!applied) {
        applyRewrites();
      }
    }, ms);
  });

})();
</script>
`

  // Inject before </body>
  if (/<\/body>/i.test(html)) {
    html = html.replace(
      /<\/body>/i,
      injectedScript + '\n</body>'
    )
  } else {
    html += injectedScript
  }

  return html
}



// ── Main Handler ──────────────────────────────────────────────────────────────
export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' })

  const { url, adCopy, persona, verifiedClaims } = req.body
  if (!url) return res.status(400).json({ error: 'URL is required' })

  if (!process.env.GROQ_API_KEY) {
    return res.status(500).json({ error: 'GROQ_API_KEY not configured. Add it to your .env.local file.' })
  }

  try {
    let pageHtml = ''
    try {
      pageHtml = await scrapePage(url)
    } catch (e) {
      return res.status(400).json({ error: `Could not fetch URL: ${e.message}` })
    }

    // FIX: Run policy check in parallel with ad analysis and page parsing
    const [adAnalysis, pageData, policyCheck] = await Promise.all([
      runAdAnalysisAgent(adCopy, verifiedClaims),
      runParserAgent(pageHtml),
      runPolicyCheckAgent(adCopy, pageHtml),
    ])

    const croplan = await runCROAgent(adAnalysis, pageData, persona)

    // FIX: Pass adCopy explicitly to content agent
    const generated = await runContentAgent(pageData, adAnalysis, croplan, persona, adCopy)
    const validation = await runValidationAgent(pageData, generated, adAnalysis)

    const final = {}
    const fields = ['h1', 'h2', 'heroText', 'ctaText']
    for (const field of fields) {
      final[field] = generated[field] || pageData[field]
      if (validation[field]?.action === 'REVERT' && !generated[field]) {
        final[field] = pageData[field]
      }
    }
    final.valueProps = generated.valueProps?.length ? generated.valueProps : pageData.valueProps

    const changes = []
    for (const field of fields) {
      if (final[field] !== pageData[field] && final[field]) {
        const planEntry = croplan.changes?.find(c => c.field === field)
        changes.push({
          field,
          original: pageData[field] || '(not found)',
          updated: final[field],
          reason: planEntry?.reason || 'Aligned to ad creative and persona intent',
        })
      }
    }

    const personalizedHtml = injectIntoOriginalPage(pageHtml, final, pageData, persona, url)

    return res.status(200).json({
      original: {
        'Headline (H1)': pageData.h1,
        'Sub-headline': pageData.h2,
        'Hero Text': pageData.heroText,
        'CTA': pageData.ctaText,
      },
      personalized: {
        'Headline (H1)': final.h1,
        'Sub-headline': final.h2,
        'Hero Text': final.heroText,
        'CTA': final.ctaText,
      },
      changes,
      insights: croplan.personaInsights || [],
      estimatedLift: croplan.estimatedLift,
      html: personalizedHtml,
      originalHtml: pageHtml.replace(/(<head[^>]*>)/i, `$1\n<base href="${url}">`),
      adAnalysis,
      validation,
      policyCheck,   // NEW: included in response
    })

  } catch (e) {
    console.error('Pipeline error:', e)
    return res.status(500).json({ error: `Pipeline failed: ${e.message}` })
  }
}
