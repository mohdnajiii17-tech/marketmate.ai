// Rich pre-seeded demo data for Noor & Hue Cosmetics
// This powers the entire workspace offline / without an API key.

export const DEMO_BUSINESS = {
  id: 'biz_noor_hue',
  name: 'Noor & Hue Cosmetics',
  category: 'Indie Beauty & Makeup',
  location: 'Jaipur, Rajasthan (ships pan-India)',
  tagline: 'Skin-kind colour, made for real Indian days.',
  founded: '2023',
  owner: 'Aanya Sharma',
  email: 'hello@noorandhue.in',
  instagram: '@noorandhue',
  whatsapp: '+91 98765 43210',
};

export const DEFAULT_BRAND_VOICE = {
  toneTags: ['Warm & honest', 'Confident, not pushy', 'Ingredient-aware', 'Festive-friendly'],
  hardRules: [
    'Never discount below 15% on hero SKUs',
    'No fairness/whitening claims — ever',
    'Always mention cruelty-free & vegan where relevant',
    'Keep copy bilingual-friendly (English + light Hinglish ok)',
  ],
  deliveryNotes: 'Pan-India shipping in 3–5 days. Free shipping above ₹999. COD available in select pin codes.',
  audienceNote: 'Primary: 18–32 women in Tier 1/2 cities who want everyday-wearable makeup that survives heat and long days.',
};

export const DEMO_PRODUCTS = [
  {
    id: 'p1',
    name: 'Rosewood Lip Tint',
    category: 'Lips',
    description: 'A buildable, weightless lip tint in a universally flattering rose-brown. Infused with almond oil and vitamin E for all-day comfort without the dry-down.',
    price: 549,
    cost: 185,
    stock: 42,
    status: 'In stock',
    sku: 'NH-LIP-01',
    usp: ['8-hr comfortable wear', 'Smudge-resistant', 'Almond oil + Vit E'],
    image: 'https://images.unsplash.com/photo-1586495777744-4413f21062fa?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Rose-toned lip tint product on a neutral background',
    tags: ['Bestseller', 'Everyday'],
  },
  {
    id: 'p2',
    name: 'Haldi Glow Serum',
    category: 'Skin Prep',
    description: 'A lightweight pre-makeup serum with turmeric, niacinamide, and squalane that gives a natural lit-from-within glow — never greasy, never sticky.',
    price: 799,
    cost: 310,
    stock: 18,
    status: 'Low stock',
    sku: 'NH-SKN-02',
    usp: ['Turmeric + Niacinamide', 'Non-greasy glow', 'Sits beautifully under makeup'],
    image: 'https://images.unsplash.com/photo-1620916566398-39f1143ab7be?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Glass serum bottle with warm botanical styling',
    tags: ['New', 'Glow'],
  },
  {
    id: 'p3',
    name: 'Kajal Kohl Pencil — Midnight',
    category: 'Eyes',
    description: 'An intensely pigmented, one-stroke kajal that stays put through humid commutes and long weddings. Dermatologically tested, safe for waterlines.',
    price: 399,
    cost: 120,
    stock: 86,
    status: 'In stock',
    sku: 'NH-EYE-03',
    usp: ['One-stroke pigment', 'Waterline-safe', '12-hr smudge hold'],
    image: 'https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Eye makeup products arranged in editorial style',
    tags: ['Staple', 'Value'],
  },
  {
    id: 'p4',
    name: 'Mitti Blush Duo',
    category: 'Cheeks',
    description: 'A duet of warm terracotta and soft rose pressed blushes, finely milled to melt into Indian skin tones without looking ashy or chalky.',
    price: 649,
    cost: 240,
    stock: 27,
    status: 'In stock',
    sku: 'NH-FCE-04',
    usp: ['Made for Indian undertones', 'Buildable matte-satin', 'Two shades in one'],
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?q=80&w=1600&auto=format&fit=crop',
    imageAlt: 'Makeup palette and blush tones in warm editorial setting',
    tags: ['Festive pick', 'Duet'],
  },
];

export function getProductById(id) {
  return DEMO_PRODUCTS.find((p) => p.id === id) || null;
}

export function calcMargin(price, cost) {
  const profit = price - cost;
  const margin = price > 0 ? (profit / price) * 100 : 0;
  return { profit, margin };
}

export function formatINR(value) {
  const n = Number(value) || 0;
  return '₹' + n.toLocaleString('en-IN');
}

// --- Audience segments with objection/hook cards ---
export const DEMO_SEGMENTS = [
  {
    id: 'seg1',
    name: 'The Everyday Office-Goer',
    who: 'Women 22–30 working hybrid/office jobs in metros & Tier-2 cities.',
    pain: 'Needs makeup that looks polished but survives heat, commute, and 9-hour days.',
    objection: '“Long-wear makeup usually feels heavy or dries my lips out.”',
    hook: 'Lead with comfort + wear-time proof: “8-hour tint that feels like nothing — survives your commute, not your lips.”',
    channels: ['Instagram Reels', 'WhatsApp'],
  },
  {
    id: 'seg2',
    name: 'The Festive / Wedding Guest',
    who: 'Women 20–35 shopping for weddings, pujas, and family functions.',
    pain: 'Wants a glow that photographs well without looking cakey or overdone.',
    objection: '“I’m worried the shade won’t suit my skin tone and I can’t return it.”',
    hook: 'Show real-skin swatches on Indian undertones + bundle a safe duo: “Made for Indian undertones — see it on 3 real skin tones.”',
    channels: ['Instagram', 'WhatsApp Broadcast'],
  },
  {
    id: 'seg3',
    name: 'The Clean-Beauty Curious',
    who: 'Students and young professionals trying to switch to kinder ingredients.',
    pain: 'Overwhelmed by “clean beauty” claims and scared of paying more for less.',
    objection: '“Is ‘clean’ just marketing? Will it actually perform?”',
    hook: 'Be specific, not fluffy: name the actives, show the finish. “Turmeric + niacinamide, no fairy-dust — real glow, real wear.”',
    channels: ['Instagram', 'In-store/Pop-up'],
  },
];

// --- Offers generated per goal ---
export const DEMO_OFFERS = {
  'clear-slow-stock': {
    goalLabel: 'Clear slow stock',
    recommended: {
      title: 'The Glow-Ready Pair',
      type: 'Bundle',
      description: 'Bundle Haldi Glow Serum + Rosewood Lip Tint as a “weekday glow kit”.',
      pricing: '₹1,199 (save ₹149 vs. buying separately)',
      marginNote: 'Blended margin ~58% after bundle discount (safe; above 50% floor).',
      why: 'Moves the slower serum by pairing it with the bestseller tint — without deep-discounting either hero SKU.',
    },
    alternates: [
      { title: 'Free mini kajal on orders above ₹1,299', type: 'Gift with purchase', marginNote: 'Protects hero margins; uses low-cost add-on.' },
      { title: '₹100 off the serum only (12.5% — within rule)', type: 'Limited discount', marginNote: 'Stays above the 15% floor? No — set to 12% to respect the rule.' },
    ],
  },
  'festive-wedding-rush': {
    goalLabel: 'Festive / Wedding rush',
    recommended: {
      title: 'The Shaadi-Ready Edit',
      type: 'Bundle',
      description: 'Mitti Blush Duo + Kajal Kohl Pencil + Rosewood Lip Tint — a complete festive face in 3 steps.',
      pricing: '₹1,449 (save ₹148) + free festive pouch',
      marginNote: 'Blended margin ~60%. Gift pouch cost ₹35, absorbed comfortably.',
      why: 'Solves the “whole look” decision in one click; festive hook lifts AOV during wedding season.',
    },
    alternates: [
      { title: 'Wedding-weekend flat kit price ₹1,499', type: 'Tiered bundle', marginNote: 'Keeps margin above 58%.' },
      { title: 'Free shipping + gift wrap on orders above ₹999', type: 'Perk', marginNote: 'No SKU discount; protects margin.' },
    ],
  },
  'first-time-buyer': {
    goalLabel: 'First-time buyer acquisition',
    recommended: {
      title: 'The First-Glow Starter',
      type: 'Entry bundle',
      description: 'Rosewood Lip Tint + Kajal Kohl Pencil — the two everyday essentials under ₹1,000.',
      pricing: '₹899 (save ₹49)',
      marginNote: 'Blended margin ~64%. Low-risk entry that still protects profit.',
      why: 'Low commitment, high delight: two proven staples that earn trust for the next purchase.',
    },
    alternates: [
      { title: '10% off first order (capped, above 15% rule respected on heroes)', type: 'Welcome offer', marginNote: 'Margin stays healthy on blended cart.' },
      { title: 'Free shipping on first order above ₹799', type: 'Perk', marginNote: 'Zero product discount.' },
    ],
  },
};

export const LOCAL_TRIGGERS = [
  { id: 'payday', label: 'Payday weekend' },
  { id: 'wedding', label: 'Wedding season' },
  { id: 'monsoon', label: 'Monsoon / Summer shift' },
  { id: 'festive', label: 'Festive gifting' },
];

export const GOALS = [
  { id: 'clear-slow-stock', label: 'Clear slow stock' },
  { id: 'festive-wedding-rush', label: 'Festive / Wedding rush' },
  { id: 'first-time-buyer', label: 'First-time buyer acquisition' },
];

// --- Campaign copy (per channel) ---
export function buildCampaignCopy({ product, offer, goalLabel, triggerLabel }) {
  const pName = product?.name || 'our hero pick';
  const offerTitle = offer?.title || 'a special edit';
  const price = offer?.pricing || (product ? formatINR(product.price) : '');
  const triggerLine = triggerLabel ? `Perfect for the ${triggerLabel.toLowerCase()}.` : 'Made for your everyday glow.';

  return {
    instagram: {
      label: 'Instagram Reel / Caption',
      subject: 'Reel hook + caption',
      text: `HOOK (on-screen): "The ${pName.toLowerCase()} that actually lasts through your day."\n\nCaption:\nMeet ${offerTitle} — ${pName} by Noor & Hue, made for real Indian days. ${triggerLine}\n\nWhy you’ll love it:\n• ${product?.usp?.[0] || 'Skin-kind, comfortable wear'}\n• ${product?.usp?.[1] || 'Made for Indian undertones'}\n• ${product?.usp?.[2] || 'Cruelty-free & vegan'}\n\n${price ? `Offer: ${price}` : ''}\n\nDM "GLOW" to order or tap the link in bio. Free shipping above ₹999.\n\n#NoorAndHue #IndianMakeup #CleanBeautyIndia #EverydayGlow #${goalLabel.replace(/[^a-zA-Z]/g, '')}`,
    },
    whatsapp: {
      label: 'WhatsApp Broadcast',
      subject: 'Broadcast message',
      text: `Hi {{first_name}} 👋\n\n${triggerLine} We put together *${offerTitle}* just for you.\n\n✨ ${pName} — ${product?.usp?.[0] || 'comfortable, all-day wear'}\n💛 ${product?.usp?.[1] || 'Made for Indian skin tones'}\n\n${price ? `Special price: ${price}` : ''}\nFree shipping above ₹999 | COD available.\n\nReply "YES" and we’ll reserve yours. Limited stock this week! — Aanya, Noor & Hue`,
    },
    poster: {
      label: 'In-Store / Pop-Up Poster',
      subject: 'Poster copy',
      text: `NOOR & HUE COSMETICS\nSkin-kind colour, made for real Indian days.\n\n${offerTitle.toUpperCase()}\n${pName}\n\n• ${product?.usp?.[0] || 'Comfortable all-day wear'}\n• ${product?.usp?.[1] || 'Made for Indian undertones'}\n• Cruelty-free & vegan\n\n${price ? `SPECIAL: ${price}` : 'Ask us for today’s offer'}\n${triggerLabel ? `This ${triggerLabel.toLowerCase()} only.` : 'This week only.'}\n\nScan to order on WhatsApp  •  @noorandhue`,
    },
  };
}

// --- Weekly action sprint ---
export function buildWeeklySprint({ product, goalLabel }) {
  const pName = product?.name || 'your hero product';
  return [
    {
      day: 'Monday',
      focus: 'Plan & prep',
      tasks: [
        { id: 'mon-1', text: `Finalise the "${goalLabel}" offer for ${pName} and confirm stock/packaging.`, channel: 'Planning', minutes: 10, done: false },
        { id: 'mon-2', text: 'Pick 1 real-skin photo or quick demo clip to anchor the week’s content.', channel: 'Content', minutes: 5, done: false },
      ],
    },
    {
      day: 'Wednesday',
      focus: 'Publish & broadcast',
      tasks: [
        { id: 'wed-1', text: `Post the Instagram Reel/caption for ${pName} with the hook in the first 2 seconds.`, channel: 'Instagram', minutes: 15, done: false },
        { id: 'wed-2', text: 'Send the WhatsApp broadcast to your warm list with the “reply YES” CTA.', channel: 'WhatsApp', minutes: 5, done: false },
      ],
    },
    {
      day: 'Friday',
      focus: 'Nudge & convert',
      tasks: [
        { id: 'fri-1', text: 'Post a story poll / “which shade are you?” sticker to re-engage viewers.', channel: 'Instagram', minutes: 5, done: false },
        { id: 'fri-2', text: 'Follow up with everyone who replied YES; confirm orders and shipping.', channel: 'WhatsApp', minutes: 10, done: false },
      ],
    },
    {
      day: 'Sunday',
      focus: 'Review & learn',
      tasks: [
        { id: 'sun-1', text: 'Log reach, inquiries, and orders in Performance & Coach.', channel: 'Review', minutes: 5, done: false },
        { id: 'sun-2', text: 'Read the Keep/Tweak/Drop recommendation and set next week’s one focus.', channel: 'Review', minutes: 5, done: false },
      ],
    },
  ];
}

export const DEMO_METRICS = {
  reach: 2840,
  inquiries: 64,
  orders: 18,
  revenue: 15282,
  spend: 1200,
  notes: 'Reel performed well on saves; WhatsApp replies converted highest.',
  loggedAt: '2026-05-04',
};

export function computeRecommendation(metrics) {
  const reach = Number(metrics.reach) || 0;
  const inquiries = Number(metrics.inquiries) || 0;
  const orders = Number(metrics.orders) || 0;
  const revenue = Number(metrics.revenue) || 0;
  const spend = Number(metrics.spend) || 0;
  const inquiryRate = reach > 0 ? (inquiries / reach) * 100 : 0;
  const conversionRate = inquiries > 0 ? (orders / inquiries) * 100 : 0;
  const roi = spend > 0 ? ((revenue - spend) / spend) * 100 : null;

  let verdict = 'Tweak';
  let headline = 'Promising signal — tighten the offer.';
  let reason = 'You are getting attention, but the path from interest to order needs one clear improvement.';
  let actions = [];

  if (orders >= 10 && conversionRate >= 15) {
    verdict = 'Keep';
    headline = 'This campaign is working. Keep it running.';
    reason = `Strong conversion (${conversionRate.toFixed(1)}% of inquiries ordered). Your hook and offer are aligned.`;
    actions = [
      'Repeat this offer for one more week with a fresh creative angle.',
      'Upsell a bundle to buyers who already converted.',
      'Save this copy as a reusable template for the next launch.',
    ];
  } else if (reach > 500 && inquiries < 10) {
    verdict = 'Tweak';
    headline = 'Good reach, weak hook. Tweak the message.';
    reason = `Reach is healthy (${reach.toLocaleString('en-IN')}) but inquiries are low (${inquiryRate.toFixed(2)}% inquiry rate). The offer may be unclear or the CTA too soft.`;
    actions = [
      'Lead with the buyer objection/hook, not the product name.',
      'Make the CTA specific (“Reply YES”, “DM GLOW”) and time-bound.',
      'Test a WhatsApp broadcast — it converts warmer audiences better.',
    ];
  } else if (inquiries >= 15 && orders < 5) {
    verdict = 'Tweak';
    headline = 'Interest is high, conversion is stuck. Tweak the offer.';
    reason = `People are asking (${inquiries} inquiries) but not buying (${conversionRate.toFixed(1)}% conversion). Price, trust, or friction is the blocker.`;
    actions = [
      'Add a margin-safe bundle or a small gift to sweeten the decision.',
      'Show real-skin proof (swatches/reviews) to remove shade anxiety.',
      'Reduce friction: confirm COD/shipping details in the first reply.',
    ];
  } else if (reach < 300 && orders < 3) {
    verdict = 'Drop';
    headline = 'Low signal. Drop this angle and test a new one.';
    reason = 'Reach and orders are both low. This angle isn’t finding its audience — don’t spend more time polishing it.';
    actions = [
      'Switch the campaign goal (e.g., festive rush or first-time buyer).',
      'Try a different segment with a sharper objection/hook.',
      'Repost at a higher-intent time (payday weekend / evening).',
    ];
  } else {
    actions = [
      'Keep the channel that drove the most inquiries; pause the rest.',
      'Tighten the hook around one clear objection.',
      'Log next week’s results to confirm the trend.',
    ];
  }

  return { verdict, headline, reason, actions, inquiryRate, conversionRate, roi };
}

export const DEMO_USER = {
  email: 'demo@noorandhue.in',
  password: 'demo123',
  name: 'Aanya Sharma',
  businessName: 'Noor & Hue Cosmetics',
  category: 'Indie Beauty & Makeup',
};
