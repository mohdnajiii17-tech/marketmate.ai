import { buildCampaignCopy, buildWeeklySprint, DEMO_OFFERS, DEMO_SEGMENTS } from '../data/seedData';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const MODEL = 'gemini-1.5-flash-latest';
const ENDPOINT = `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent?key=${API_KEY}`;

export function isGeminiConfigured() {
  return Boolean(API_KEY && String(API_KEY).trim().length > 10);
}

async function callGemini({ system, prompt, schema }) {
  if (!isGeminiConfigured()) {
    throw new Error('Gemini API key not configured');
  }
  const body = {
    contents: [{ role: 'user', parts: [{ text: prompt }] }],
    systemInstruction: { parts: [{ text: system }] },
    generationConfig: {
      temperature: 0.7,
      topP: 0.9,
      maxOutputTokens: 2048,
      responseMimeType: 'application/json',
      responseSchema: schema,
    },
  };

  const res = await fetch(ENDPOINT, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`Gemini error ${res.status}: ${text.slice(0, 200)}`);
  }
  const data = await res.json();
  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text) throw new Error('Empty Gemini response');
  return JSON.parse(text);
}

const campaignSchema = {
  type: 'object',
  properties: {
    segments: {
      type: 'array',
      items: {
        type: 'object',
        properties: {
          name: { type: 'string' },
          who: { type: 'string' },
          pain: { type: 'string' },
          objection: { type: 'string' },
          hook: { type: 'string' },
        },
        required: ['name', 'who', 'pain', 'objection', 'hook'],
      },
    },
    offer: {
      type: 'object',
      properties: {
        title: { type: 'string' },
        type: { type: 'string' },
        description: { type: 'string' },
        pricing: { type: 'string' },
        marginNote: { type: 'string' },
        why: { type: 'string' },
      },
      required: ['title', 'type', 'description', 'pricing', 'marginNote', 'why'],
    },
    copy: {
      type: 'object',
      properties: {
        instagram: { type: 'string' },
        whatsapp: { type: 'string' },
        poster: { type: 'string' },
      },
      required: ['instagram', 'whatsapp', 'poster'],
    },
  },
  required: ['segments', 'offer', 'copy'],
};

/**
 * Generate campaign content. Falls back to local deterministic data on any failure.
 * Returns { source: 'gemini'|'fallback', segments, offer, copy }
 */
export async function generateCampaign({ business, brandVoice, product, goal, triggerLabel }) {
  const goalLabelMap = {
    'clear-slow-stock': 'Clear slow stock',
    'festive-wedding-rush': 'Festive / Wedding rush',
    'first-time-buyer': 'First-time buyer acquisition',
  };
  const goalLabel = goalLabelMap[goal] || goal;

  const fallback = () => {
    const offerPack = DEMO_OFFERS[goal] || DEMO_OFFERS['festive-wedding-rush'];
    const copy = buildCampaignCopy({ product, offer: offerPack.recommended, goalLabel, triggerLabel });
    return {
      source: 'fallback',
      segments: DEMO_SEGMENTS,
      offer: offerPack.recommended,
      alternates: offerPack.alternates,
      copy,
    };
  };

  if (!isGeminiConfigured()) return fallback();

  const system = `You are MarketMate AI, a marketing strategist for small independent brands in India. 
Write in a warm, honest, confident tone. Never make fairness/whitening claims. 
Respect the brand's hard rules. Be specific and practical. Prices are in INR (₹). 
Return ONLY JSON matching the schema.`;

  const prompt = `Business: ${business.name} (${business.category}), ${business.location}. Tagline: ${business.tagline}
Brand voice: ${brandVoice.toneTags.join(', ')}.
Hard rules: ${brandVoice.hardRules.join(' | ')}
Audience note: ${brandVoice.audienceNote}

Product: ${product.name} (${product.category}). Price ₹${product.price}, cost ₹${product.cost}, margin ${(((product.price - product.cost) / product.price) * 100).toFixed(1)}%.
USPs: ${product.usp.join(', ')}. Description: ${product.description}

Campaign goal: ${goalLabel}. Local trigger: ${triggerLabel || 'none'}.

Generate:
1. 3 customer segments, each with a buyer objection and an exact hook to convert them.
2. One margin-safe offer (respect "never discount below 15%" on hero SKUs; use bundles/gifts/tiered perks when safer). Include pricing in ₹ and a margin note.
3. Channel copy for Instagram Reel/caption, WhatsApp Broadcast, and an In-Store/Pop-up Poster. Keep WhatsApp personal and short. Keep poster punchy.`;

  try {
    const result = await callGemini({ system, prompt, schema: campaignSchema });
    // normalize into the app's expected shape
    const offerPack = DEMO_OFFERS[goal] || DEMO_OFFERS['festive-wedding-rush'];
    const copy = {
      instagram: { label: 'Instagram Reel / Caption', subject: 'Reel hook + caption', text: result.copy.instagram },
      whatsapp: { label: 'WhatsApp Broadcast', subject: 'Broadcast message', text: result.copy.whatsapp },
      poster: { label: 'In-Store / Pop-Up Poster', subject: 'Poster copy', text: result.copy.poster },
    };
    const segments = (result.segments || []).map((s, i) => ({ id: `ai-seg-${i}`, ...s, channels: DEMO_SEGMENTS[i]?.channels || ['Instagram', 'WhatsApp'] }));
    return {
      source: 'gemini',
      segments: segments.length ? segments : DEMO_SEGMENTS,
      offer: result.offer,
      alternates: offerPack.alternates,
      copy,
    };
  } catch (err) {
    console.warn('Gemini generation failed, using fallback:', err.message);
    return fallback();
  }
}

export function generateSprint({ product, goal }) {
  const goalLabelMap = {
    'clear-slow-stock': 'Clear slow stock',
    'festive-wedding-rush': 'Festive / Wedding rush',
    'first-time-buyer': 'First-time buyer acquisition',
  };
  return buildWeeklySprint({ product, goalLabel: goalLabelMap[goal] || goal });
}
