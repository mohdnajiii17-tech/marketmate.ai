import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  Check,
  Copy,
  Loader2,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Target,
  Wand2,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { DEMO_OFFERS, DEMO_SEGMENTS, GOALS, LOCAL_TRIGGERS, buildCampaignCopy, calcMargin, formatINR } from '../data/seedData'
import { generateCampaign, isGeminiConfigured } from '../services/gemini'

function CopyButton({ text }) {
  const [copied, setCopied] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text)
    } catch {
      const ta = document.createElement('textarea')
      ta.value = text
      document.body.appendChild(ta)
      ta.select()
      document.execCommand('copy')
      document.body.removeChild(ta)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1600)
  }
  return (
    <button onClick={copy} className="inline-flex items-center gap-2 px-3 py-1.5 text-xs font-semibold border border-hairline bg-linen hover:border-crimson/40 hover:text-crimson transition-colors">
      {copied ? <Check size={14} className="text-sage" /> : <Copy size={14} />}
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

export default function AudienceStudio() {
  const navigate = useNavigate()
  const { workspace, setActiveCampaign, resetSprint } = useApp()
  const { products, business, brandVoice, activeCampaign } = workspace

  const selectedProduct = products.find((p) => p.id === activeCampaign.productId) || products[0]
  const [goal, setGoal] = useState(activeCampaign.goal || 'festive-wedding-rush')
  const [trigger, setTrigger] = useState(activeCampaign.trigger || 'wedding')
  const [generating, setGenerating] = useState(false)
  const [source, setSource] = useState('ready-made')
  const [segments, setSegments] = useState(DEMO_SEGMENTS)
  const [offer, setOffer] = useState(DEMO_OFFERS[activeCampaign.goal || 'festive-wedding-rush'].recommended)
  const [alternates, setAlternates] = useState(DEMO_OFFERS[activeCampaign.goal || 'festive-wedding-rush'].alternates)
  const [copyPack, setCopyPack] = useState(() => {
    const g = activeCampaign.goal || 'festive-wedding-rush'
    const t = LOCAL_TRIGGERS.find((x) => x.id === (activeCampaign.trigger || 'wedding'))?.label
    return buildCampaignCopy({ product: selectedProduct, offer: DEMO_OFFERS[g].recommended, goalLabel: GOALS.find((x) => x.id === g)?.label, triggerLabel: t })
  })
  const [activeChannel, setActiveChannel] = useState('instagram')

  const triggerLabel = LOCAL_TRIGGERS.find((t) => t.id === trigger)?.label
  const goalLabel = GOALS.find((g) => g.id === goal)?.label || goal

  // keep context in sync
  useEffect(() => {
    setActiveCampaign({ productId: selectedProduct?.id, goal, trigger })
  }, [selectedProduct?.id, goal, trigger])

  // when goal or product changes, refresh default offer/copy (but keep segments unless regenerated)
  useEffect(() => {
    const offerPack = DEMO_OFFERS[goal] || DEMO_OFFERS['festive-wedding-rush']
    setOffer(offerPack.recommended)
    setAlternates(offerPack.alternates)
    setCopyPack(buildCampaignCopy({ product: selectedProduct, offer: offerPack.recommended, goalLabel, triggerLabel }))
    setSource('ready-made')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [goal, selectedProduct?.id, trigger])

  const marginInfo = useMemo(() => {
    if (!selectedProduct) return { margin: 0, profit: 0 }
    return calcMargin(selectedProduct.price, selectedProduct.cost)
  }, [selectedProduct])

  const handleGenerate = async () => {
    if (!selectedProduct) return
    setGenerating(true)
    const result = await generateCampaign({
      business,
      brandVoice,
      product: selectedProduct,
      goal,
      triggerLabel,
    })
    setSegments(result.segments || DEMO_SEGMENTS)
    setOffer(result.offer)
    setAlternates(result.alternates || (DEMO_OFFERS[goal] || DEMO_OFFERS['festive-wedding-rush']).alternates)
    setCopyPack(result.copy)
    setSource(result.source === 'gemini' ? 'gemini' : 'fallback')
    setGenerating(false)
  }

  const handleSendToPlanner = () => {
    resetSprint(selectedProduct, goalLabel)
    navigate('/app/planner')
  }

  const channels = [
    { id: 'instagram', label: 'Instagram Reel / Caption' },
    { id: 'whatsapp', label: 'WhatsApp Broadcast' },
    { id: 'poster', label: 'In-Store / Pop-Up Poster' },
  ]

  const activeCopy = copyPack[activeChannel]

  return (
    <div className="space-y-8 max-w-[1400px]">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <p className="label text-clay mb-2">Audience & Offer Studio</p>
          <h1 className="font-serif text-3xl sm:text-4xl text-espresso leading-tight">
            Know the hesitation. <span className="italic text-crimson">Answer it beautifully.</span>
          </h1>
          <p className="mt-2 text-sm text-umber max-w-2xl leading-relaxed">
            Build a campaign around real buyer objections, protect your margins, and generate copy you can post, send, or print.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <span className="text-[11px] text-umber">
            {isGeminiConfigured() ? (
              <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-sage" />Gemini connected</span>
            ) : (
              <span className="inline-flex items-center gap-1.5"><span className="h-1.5 w-1.5 rounded-full bg-ochre" />Using smart demo data (add VITE_GEMINI_API_KEY for live AI)</span>
            )}
          </span>
        </div>
      </div>

      {/* Controls */}
      <section className="card p-5">
        <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
          <div>
            <label className="label mb-1.5">Product</label>
            <select
              className="input"
              value={selectedProduct?.id || ''}
              onChange={(e) => setActiveCampaign({ productId: e.target.value })}
            >
              {products.map((p) => (
                <option key={p.id} value={p.id}>{p.name}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label mb-1.5">Campaign goal</label>
            <select className="input" value={goal} onChange={(e) => setGoal(e.target.value)}>
              {GOALS.map((g) => (
                <option key={g.id} value={g.id}>{g.label}</option>
              ))}
            </select>
          </div>
          <div>
            <label className="label mb-1.5">Local trigger</label>
            <select className="input" value={trigger} onChange={(e) => setTrigger(e.target.value)}>
              {LOCAL_TRIGGERS.map((t) => (
                <option key={t.id} value={t.id}>{t.label}</option>
              ))}
            </select>
          </div>
          <div className="flex items-end gap-2">
            <button onClick={handleGenerate} disabled={generating} className="btn-primary w-full">
              {generating ? <Loader2 size={16} className="animate-spin" /> : <Wand2 size={16} />}
              {generating ? 'Generating…' : 'Generate campaign'}
            </button>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-hairline flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-umber">
          <span><span className="font-semibold text-espresso">Product margin:</span> <span className="tabular-nums text-clay font-semibold">{marginInfo.margin.toFixed(1)}%</span> ({formatINR(marginInfo.profit)} profit / unit)</span>
          <span><span className="font-semibold text-espresso">Guardrail:</span> never discount below 15% on hero SKUs</span>
          <span className="ml-auto inline-flex items-center gap-1.5">
            {source === 'gemini' ? <><span className="h-1.5 w-1.5 rounded-full bg-sage" />AI-generated</> : source === 'fallback' ? <><span className="h-1.5 w-1.5 rounded-full bg-ochre" />Fallback data (AI unavailable)</> : <><span className="h-1.5 w-1.5 rounded-full bg-hairline" />Ready-made demo</>}
          </span>
        </div>
      </section>

      <div className="grid xl:grid-cols-12 gap-6">
        {/* Segments */}
        <section className="xl:col-span-7 space-y-4">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="label text-clay mb-1">Customer segments</p>
              <h2 className="font-serif text-2xl text-espresso">Who you’re talking to — and what’s holding them back</h2>
            </div>
          </div>
          <div className="space-y-4">
            {segments.map((seg, idx) => (
              <article key={seg.id || idx} className="card p-5">
                <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-clay mb-1">Segment {idx + 1}</p>
                    <h3 className="font-serif text-xl text-espresso">{seg.name}</h3>
                    <p className="text-sm text-umber mt-1">{seg.who}</p>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {(seg.channels || ['Instagram', 'WhatsApp']).map((c) => (
                      <span key={c} className="px-2 py-1 text-[10px] uppercase tracking-wide bg-parchment border border-hairline text-umber">{c}</span>
                    ))}
                  </div>
                </div>
                <p className="text-sm text-umber leading-relaxed mb-4"><span className="font-medium text-espresso">Pain:</span> {seg.pain || '—'}</p>
                <div className="grid md:grid-cols-2 gap-4">
                  <div className="bg-[#FBF6F2] border border-hairline p-4">
                    <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-umber mb-2 flex items-center gap-2">
                      <Target size={12} className="text-clay" /> Buyer objection
                    </p>
                    <p className="text-sm text-espresso leading-relaxed">{seg.objection}</p>
                  </div>
                  <div className="bg-[#F3EDEA] border border-[#E6D6D2] p-4">
                    <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-crimson mb-2 flex items-center gap-2">
                      <Sparkles size={12} className="text-crimson" /> Hook that converts
                    </p>
                    <p className="text-sm text-espresso leading-relaxed font-medium">{seg.hook}</p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Offer engine */}
        <section className="xl:col-span-5 space-y-4">
          <div>
            <p className="label text-clay mb-1">Margin-safe offer engine</p>
            <h2 className="font-serif text-2xl text-espresso">An offer that sells without hurting profit</h2>
          </div>
          <div className="card p-5 border-l-2 border-l-crimson">
            <div className="flex items-start justify-between gap-3 mb-3">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-clay mb-1">Recommended offer</p>
                <h3 className="font-serif text-2xl text-espresso leading-snug">{offer.title}</h3>
                <p className="text-xs text-umber mt-1">{offer.type}</p>
              </div>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 bg-[#EDF3EC] text-sage text-[11px] font-semibold border border-[#D5E2D2] whitespace-nowrap">
                <ShieldCheck size={13} /> Margin-safe
              </span>
            </div>
            <p className="text-sm text-umber leading-relaxed mb-4">{offer.description}</p>
            <div className="space-y-3">
              <div className="bg-parchment border border-hairline px-4 py-3">
                <p className="text-[10px] tracking-[0.1em] uppercase text-umber mb-1">Pricing</p>
                <p className="text-sm font-semibold text-espresso">{offer.pricing}</p>
              </div>
              <div className="bg-parchment border border-hairline px-4 py-3">
                <p className="text-[10px] tracking-[0.1em] uppercase text-umber mb-1">Margin note</p>
                <p className="text-sm text-umber">{offer.marginNote}</p>
              </div>
            </div>
            <div className="mt-4 pt-4 border-t border-hairline">
              <p className="text-[10px] tracking-[0.1em] uppercase text-umber mb-1">Why this works</p>
              <p className="text-sm text-umber leading-relaxed">{offer.why}</p>
            </div>
          </div>

          <div className="card p-5">
            <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-umber mb-3">Other margin-safe options</p>
            <ul className="space-y-3">
              {(alternates || []).map((a, i) => (
                <li key={i} className="pb-3 border-b border-hairline/70 last:border-b-0 last:pb-0">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <p className="text-sm font-semibold text-espresso">{a.title}</p>
                      <p className="text-xs text-umber mt-0.5">{a.type}</p>
                    </div>
                  </div>
                  <p className="text-xs text-clay mt-1.5">{a.marginNote}</p>
                </li>
              ))}
            </ul>
          </div>

          <button onClick={handleSendToPlanner} className="btn-secondary w-full">
            Turn this into a weekly sprint
            <ArrowRight size={16} />
          </button>
        </section>
      </div>

      {/* Copy generator */}
      <section className="card p-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-5">
          <div>
            <p className="label text-clay mb-1">Multi-channel copy</p>
            <h2 className="font-serif text-2xl text-espresso">One campaign, three native formats</h2>
            <p className="text-sm text-umber mt-1">Tailored for how people actually read each channel. Edit anything, then copy with one click.</p>
          </div>
          <button onClick={handleGenerate} disabled={generating} className="btn-ghost text-xs border border-hairline bg-linen">
            <RefreshCw size={14} className={generating ? 'animate-spin' : ''} />
            Regenerate
          </button>
        </div>

        <div className="flex flex-wrap gap-2 border-b border-hairline mb-5">
          {channels.map((c) => (
            <button
              key={c.id}
              onClick={() => setActiveChannel(c.id)}
              className={`px-4 py-3 text-sm font-semibold border-b-2 -mb-px transition-colors ${
                activeChannel === c.id ? 'border-crimson text-espresso' : 'border-transparent text-umber hover:text-espresso'
              }`}
            >
              {c.label}
            </button>
          ))}
        </div>

        <div className="grid lg:grid-cols-12 gap-6">
          <div className="lg:col-span-8">
            <div className="flex items-center justify-between gap-3 mb-3">
              <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-umber">{activeCopy?.subject || 'Copy'}</p>
              <CopyButton text={activeCopy?.text || ''} />
            </div>
            <textarea
              className="input min-h-[320px] leading-relaxed font-sans text-[14px] bg-[#FBF8F4]"
              value={activeCopy?.text || ''}
              onChange={(e) => setCopyPack((prev) => ({ ...prev, [activeChannel]: { ...prev[activeChannel], text: e.target.value } }))}
            />
          </div>
          <div className="lg:col-span-4">
            <div className="bg-parchment border border-hairline p-5 h-full">
              <p className="label text-clay mb-3">Channel tip</p>
              {activeChannel === 'instagram' && (
                <div className="space-y-3 text-sm text-umber leading-relaxed">
                  <p className="font-medium text-espresso">Hook in the first line.</p>
                  <p>Put the objection-busting line on-screen in the first 2 seconds of the Reel. Keep the caption skimmable and end with one clear CTA.</p>
                  <p className="text-xs border-t border-hairline pt-3">Best for: discovery, saves, and brand feel.</p>
                </div>
              )}
              {activeChannel === 'whatsapp' && (
                <div className="space-y-3 text-sm text-umber leading-relaxed">
                  <p className="font-medium text-espresso">Personal, short, easy to reply to.</p>
                  <p>Use the customer's name, one clear offer, and a reply keyword like “YES”. WhatsApp works best for warm audiences and repeat buyers.</p>
                  <p className="text-xs border-t border-hairline pt-3">Best for: conversions and repeat orders.</p>
                </div>
              )}
              {activeChannel === 'poster' && (
                <div className="space-y-3 text-sm text-umber leading-relaxed">
                  <p className="font-medium text-espresso">One glance, one offer.</p>
                  <p>Keep it bold and scannable. A pop-up poster should answer: what is it, why should I care, and how do I buy — in under 5 seconds.</p>
                  <p className="text-xs border-t border-hairline pt-3">Best for: pop-ups, counters, and walk-in trust.</p>
                </div>
              )}
              <div className="mt-6 pt-4 border-t border-hairline">
                <p className="text-[10px] tracking-[0.1em] uppercase text-umber mb-2">Campaign context</p>
                <p className="text-sm text-espresso font-medium">{selectedProduct?.name}</p>
                <p className="text-xs text-umber mt-1">{goalLabel} · {triggerLabel}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
