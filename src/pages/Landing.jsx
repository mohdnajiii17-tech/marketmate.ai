import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {
  ArrowRight,
  BarChart3,
  Check,
  ChevronRight,
  Megaphone,
  MessageCircle,
  Printer,
  ShieldCheck,
  Sparkles,
  Target,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { DEMO_PRODUCTS, formatINR } from '../data/seedData'

const showcaseTabs = [
  { id: 'product', label: 'A real product' },
  { id: 'campaign', label: 'Becomes a campaign' },
  { id: 'sprint', label: 'Turns into a weekly sprint' },
]

export default function Landing() {
  const navigate = useNavigate()
  const { user, loginDemo } = useApp()
  const [activeTab, setActiveTab] = useState('product')
  const [activePlan, setActivePlan] = useState('growth')

  const handleStart = () => {
    if (user) navigate('/app')
    else navigate('/login')
  }

  const handleDemo = () => {
    loginDemo()
    navigate('/app')
  }

  const product = DEMO_PRODUCTS[0]

  return (
    <div className="min-h-screen bg-linen text-espresso">
      {/* Nav */}
      <header className="sticky top-0 z-40 bg-linen/90 backdrop-blur border-b border-hairline/80">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-4 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-baseline gap-2">
            <span className="font-serif text-2xl font-semibold tracking-tight text-espresso">MarketMate</span>
            <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-crimson">AI</span>
          </Link>
          <nav className="hidden md:flex items-center gap-7 text-sm text-umber">
            <a href="#how" className="hover:text-espresso transition-colors">How it works</a>
            <a href="#preview" className="hover:text-espresso transition-colors">Product preview</a>
            <a href="#pricing" className="hover:text-espresso transition-colors">Pricing</a>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/login" className="hidden sm:inline-flex btn-ghost text-sm">Sign in</Link>
            <button onClick={handleStart} className="btn-primary text-sm">
              Start free workspace
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="border-b border-hairline paper-grain">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10 md:py-16 lg:py-20">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-end">
            <div className="lg:col-span-6 xl:col-span-6">
              <p className="label text-clay mb-5 flex items-center gap-3">
                <span className="inline-block h-px w-8 bg-clay/60" />
                The agency-free marketing workspace
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.6rem] xl:text-6xl leading-[1.06] text-espresso max-w-2xl">
                Marketing that knows your <span className="text-crimson italic">margins</span>, not just your hashtags.
              </h1>
              <p className="mt-6 text-base sm:text-lg leading-relaxed text-umber max-w-xl">
                MarketMate AI helps independent brands plan offers, write buyer-first campaigns, and run a 15-minute weekly marketing sprint —
                built for how you actually sell on Instagram, WhatsApp, and at the counter.
              </p>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button onClick={handleStart} className="btn-primary">
                  Start free workspace
                  <ArrowRight size={16} />
                </button>
                <button onClick={handleDemo} className="btn-secondary">
                  Explore live demo
                </button>
              </div>
              <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-umber">
                <span className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-crimson" />No agency retainer</span>
                <span className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-crimson" />Works in ₹ INR</span>
                <span className="flex items-center gap-2"><span className="h-1 w-1 rounded-full bg-crimson" />Built for small teams</span>
              </div>
            </div>

            {/* Hero visual / mock */}
            <div className="lg:col-span-6 xl:col-span-6">
              <div className="bg-ivory border border-hairline shadow-card overflow-hidden">
                <div className="border-b border-hairline px-5 py-3 flex items-center justify-between bg-parchment/50">
                  <div className="flex items-center gap-3">
                    <div className="flex gap-1.5">
                      <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
                      <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
                      <span className="h-2.5 w-2.5 rounded-full bg-hairline" />
                    </div>
                    <p className="text-[11px] tracking-wide text-umber">Noor & Hue Cosmetics — workspace</p>
                  </div>
                  <span className="text-[10px] font-semibold tracking-[0.12em] uppercase text-clay bg-[#F3E6DC] px-2 py-1">Live demo</span>
                </div>
                <div className="grid sm:grid-cols-5">
                  <div className="sm:col-span-3 relative min-h-[280px] sm:min-h-[380px]">
                    <img
                      src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?q=80&w=1400&auto=format&fit=crop"
                      alt="Makeup products arranged in a warm editorial flat lay"
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#1F1A17]/45 via-transparent to-transparent" />
                    <div className="absolute bottom-0 left-0 p-5 sm:p-6">
                      <p className="text-[10px] font-semibold tracking-[0.16em] uppercase text-[#F6F1EA]/80 mb-1">Featured product</p>
                      <p className="font-serif text-2xl text-[#FAF7F2]">Rosewood Lip Tint</p>
                      <p className="text-sm text-[#F6F1EA]/85 mt-1">₹549 · 66% margin · Bestseller</p>
                    </div>
                  </div>
                  <div className="sm:col-span-2 p-5 bg-ivory border-t sm:border-t-0 sm:border-l border-hairline flex flex-col justify-between gap-5">
                    <div>
                      <p className="label mb-3">Buyer hook</p>
                      <p className="font-serif text-lg leading-snug text-espresso">
                        “The 8-hour tint that feels like nothing — survives your commute, not your lips.”
                      </p>
                    </div>
                    <div className="space-y-3">
                      <div className="bg-parchment border border-hairline p-3">
                        <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-umber mb-1">Margin-safe offer</p>
                        <p className="text-sm font-medium text-espresso">The First-Glow Starter</p>
                        <p className="text-xs text-umber mt-1">₹899 bundle · 64% blended margin</p>
                      </div>
                      <div className="flex items-center gap-2 text-xs text-umber">
                        <span className="inline-flex items-center gap-1 text-sage font-medium"><Check size={13} /> Ready for</span>
                        <span className="px-2 py-0.5 bg-linen border border-hairline">Instagram</span>
                        <span className="px-2 py-0.5 bg-linen border border-hairline">WhatsApp</span>
                        <span className="px-2 py-0.5 bg-linen border border-hairline">Poster</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-xs text-umber/80">
                Showcased with <span className="text-umber">Noor & Hue Cosmetics</span>, an indie makeup brand — MarketMate works for any small business.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Value / Differentiation */}
      <section id="how" className="border-b border-hairline bg-ivory/50">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 md:py-20">
          <div className="max-w-2xl mb-12">
            <p className="label text-clay mb-3">Why MarketMate is different</p>
            <h2 className="font-serif text-3xl sm:text-4xl leading-tight text-espresso">
              Not another caption generator. A marketing brain for your business.
            </h2>
          </div>
          <div className="grid md:grid-cols-3 gap-0 border border-hairline bg-ivory">
            {[
              {
                icon: ShieldCheck,
                kicker: '01 / Profit-aware',
                title: 'Margin-Safe Offer Logic',
                body: 'Every bundle, discount, or freebie is checked against your real unit cost and your guardrails — like “never discount below 15%.” Growth that actually protects your profit.',
                proof: 'Live gross margin on every product',
              },
              {
                icon: Target,
                kicker: '02 / Buyer-first',
                title: 'Objection-First Buyer Hooks',
                body: 'We start with what stops a customer from buying — “Will this suit my skin tone?” — then craft the exact hook that answers it. That’s what turns interest into orders.',
                proof: 'Objection + hook cards per segment',
              },
              {
                icon: Megaphone,
                kicker: '03 / Channel-native',
                title: 'Native WhatsApp + Instagram + Print',
                body: 'One campaign becomes a Reel caption, a personal WhatsApp broadcast, and an in-store/pop-up poster — each written for the way people actually read that channel.',
                proof: 'One click, three ready-to-use formats',
              },
            ].map((f, i) => {
              const Icon = f.icon
              return (
                <div key={f.title} className={`p-7 md:p-8 ${i < 2 ? 'border-b md:border-b-0 md:border-r border-hairline' : ''}`}>
                  <div className="flex items-center justify-between mb-6">
                    <div className="h-10 w-10 flex items-center justify-center border border-hairline bg-parchment text-crimson">
                      <Icon size={20} strokeWidth={1.5} />
                    </div>
                    <span className="text-[10px] font-semibold tracking-[0.14em] uppercase text-umber/70">{f.kicker}</span>
                  </div>
                  <h3 className="font-serif text-2xl text-espresso leading-snug mb-3">{f.title}</h3>
                  <p className="text-sm leading-relaxed text-umber mb-5">{f.body}</p>
                  <p className="text-xs font-medium text-clay flex items-center gap-2">
                    <span className="h-px w-4 bg-clay/50" />
                    {f.proof}
                  </p>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Interactive Showcase */}
      <section id="preview" className="border-b border-hairline">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 md:py-20">
          <div className="grid lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-4">
              <p className="label text-clay mb-3">See it in action</p>
              <h2 className="font-serif text-3xl sm:text-4xl leading-tight text-espresso mb-4">
                One product. A whole week of marketing, sorted.
              </h2>
              <p className="text-sm leading-relaxed text-umber mb-8">
                Pick a product, choose a goal, and MarketMate builds the offer, the copy, and the plan. Here’s how it unfolds for a real indie brand.
              </p>
              <div className="space-y-2">
                {showcaseTabs.map((t, idx) => (
                  <button
                    key={t.id}
                    onClick={() => setActiveTab(t.id)}
                    className={`w-full text-left px-4 py-4 border transition-all flex items-center gap-4 ${
                      activeTab === t.id
                        ? 'bg-ivory border-crimson/30 shadow-card'
                        : 'bg-transparent border-hairline hover:bg-ivory/70'
                    }`}
                  >
                    <span className={`font-serif text-lg ${activeTab === t.id ? 'text-crimson' : 'text-umber/50'}`}>0{idx + 1}</span>
                    <span className={`text-sm font-semibold ${activeTab === t.id ? 'text-espresso' : 'text-umber'}`}>{t.label}</span>
                    {activeTab === t.id && <ChevronRight size={16} className="ml-auto text-crimson" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="bg-ivory border border-hairline shadow-card min-h-[420px]">
                {activeTab === 'product' && (
                  <div className="grid sm:grid-cols-2 min-h-[420px]">
                    <div className="relative min-h-[280px]">
                      <img src={product.image} alt={product.imageAlt} className="absolute inset-0 w-full h-full object-cover" />
                    </div>
                    <div className="p-7 flex flex-col justify-center">
                      <p className="label text-clay mb-3">{product.category}</p>
                      <h3 className="font-serif text-3xl text-espresso mb-3">{product.name}</h3>
                      <p className="text-sm text-umber leading-relaxed mb-6">{product.description}</p>
                      <div className="grid grid-cols-3 gap-4 border-t border-hairline pt-5">
                        <div>
                          <p className="text-[10px] tracking-[0.1em] uppercase text-umber mb-1">Price</p>
                          <p className="text-lg font-semibold text-espresso tabular-nums">{formatINR(product.price)}</p>
                        </div>
                        <div>
                          <p className="text-[10px] tracking-[0.1em] uppercase text-umber mb-1">Cost</p>
                          <p className="text-lg font-semibold text-espresso tabular-nums">{formatINR(product.cost)}</p>
                        </div>
                        <div>
                          <p className="text-[10px] tracking-[0.1em] uppercase text-umber mb-1">Margin</p>
                          <p className="text-lg font-semibold text-clay tabular-nums">66.3%</p>
                        </div>
                      </div>
                      <div className="mt-5 flex flex-wrap gap-2">
                        {product.usp.map((u) => (
                          <span key={u} className="px-2.5 py-1 text-[11px] bg-parchment border border-hairline text-umber">{u}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'campaign' && (
                  <div className="p-7 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-6 pb-6 border-b border-hairline">
                      <div>
                        <p className="label text-clay mb-2">Generated campaign</p>
                        <h3 className="font-serif text-2xl sm:text-3xl text-espresso">The Shaadi-Ready Edit</h3>
                        <p className="text-sm text-umber mt-2">Goal: Festive / Wedding rush · Trigger: Wedding season</p>
                      </div>
                      <span className="inline-flex items-center gap-2 px-3 py-1.5 bg-[#EDF3EC] text-sage text-xs font-semibold border border-[#D5E2D2]">
                        <ShieldCheck size={14} /> Margin-safe: 60% blended
                      </span>
                    </div>
                    <div className="grid md:grid-cols-2 gap-6">
                      <div className="space-y-4">
                        <div>
                          <p className="label mb-2">Buyer objection</p>
                          <p className="text-sm text-umber leading-relaxed bg-parchment/60 border border-hairline p-4">
                            “I’m worried the shade won’t suit my skin tone and I can’t return it.”
                          </p>
                        </div>
                        <div>
                          <p className="label mb-2">The hook that converts</p>
                          <p className="font-serif text-lg text-espresso leading-snug border-l-2 border-crimson pl-4">
                            “Made for Indian undertones — see it on 3 real skin tones.”
                          </p>
                        </div>
                        <div className="pt-2">
                          <p className="label mb-2">Offer</p>
                          <p className="text-sm text-espresso font-medium">Mitti Blush Duo + Kajal + Rosewood Lip Tint</p>
                          <p className="text-sm text-umber mt-1">₹1,449 (save ₹148) + free festive pouch</p>
                        </div>
                      </div>
                      <div>
                        <p className="label mb-2">WhatsApp broadcast (ready to send)</p>
                        <div className="bg-[#F3EDEA] border border-hairline p-4 text-sm text-umber leading-relaxed whitespace-pre-line font-sans">
{`Hi {{first_name}} 👋

Perfect for the wedding season. We put together *The Shaadi-Ready Edit* just for you.

✨ Rosewood Lip Tint — 8-hr comfortable wear
💛 Made for Indian undertones

Special price: ₹1,449 (save ₹148) + free festive pouch
Free shipping above ₹999 | COD available.

Reply "YES" and we’ll reserve yours. Limited stock this week! — Aanya, Noor & Hue`}
                        </div>
                        <div className="mt-3 flex gap-2 text-[11px] text-umber">
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-linen border border-hairline"><MessageCircle size={12} /> WhatsApp</span>
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-linen border border-hairline"><Sparkles size={12} /> Instagram</span>
                          <span className="inline-flex items-center gap-1 px-2 py-1 bg-linen border border-hairline"><Printer size={12} /> Poster</span>
                        </div>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'sprint' && (
                  <div className="p-7 sm:p-8">
                    <div className="flex flex-wrap items-start justify-between gap-4 mb-6 pb-6 border-b border-hairline">
                      <div>
                        <p className="label text-clay mb-2">15-minute weekly action sprint</p>
                        <h3 className="font-serif text-2xl sm:text-3xl text-espresso">Your week, already planned.</h3>
                        <p className="text-sm text-umber mt-2">Four focused touchpoints. About 55 minutes total. No agency required.</p>
                      </div>
                      <div className="text-right">
                        <p className="text-[10px] tracking-[0.1em] uppercase text-umber mb-1">Weekly progress</p>
                        <p className="font-serif text-2xl text-crimson tabular-nums">3 / 8 <span className="text-base text-umber font-sans">done</span></p>
                      </div>
                    </div>
                    <div className="space-y-4">
                      {[
                        { day: 'Monday', focus: 'Plan & prep', task: 'Finalise "Festive / Wedding rush" offer and confirm stock.', channel: 'Planning', done: true },
                        { day: 'Wednesday', focus: 'Publish & broadcast', task: 'Post the Reel with the hook in the first 2 seconds + send WhatsApp broadcast.', channel: 'Instagram + WhatsApp', done: true },
                        { day: 'Friday', focus: 'Nudge & convert', task: 'Story poll to re-engage viewers; follow up "YES" replies to confirm orders.', channel: 'WhatsApp', done: false },
                        { day: 'Sunday', focus: 'Review & learn', task: 'Log results and read your Keep / Tweak / Drop recommendation.', channel: 'Review', done: false },
                      ].map((s) => (
                        <div key={s.day} className="flex gap-4 items-start py-3 border-b border-hairline/70 last:border-b-0">
                          <div className={`mt-0.5 h-5 w-5 flex-shrink-0 border flex items-center justify-center ${s.done ? 'bg-crimson border-crimson text-ivory' : 'border-hairline bg-linen'}`}>
                            {s.done && <Check size={12} strokeWidth={2.5} />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                              <p className="text-sm font-semibold text-espresso">{s.day}</p>
                              <p className="text-[11px] text-umber">{s.focus}</p>
                              <span className="ml-auto text-[10px] tracking-[0.08em] uppercase text-clay bg-parchment px-2 py-0.5 border border-hairline/70">{s.channel}</span>
                            </div>
                            <p className={`text-sm mt-1 leading-relaxed ${s.done ? 'text-umber/70 line-through decoration-hairline' : 'text-umber'}`}>{s.task}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="border-b border-hairline bg-ivory/40">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-16 md:py-20">
          <div className="grid lg:grid-cols-12 gap-10">
            <div className="lg:col-span-4">
              <p className="label text-clay mb-3">Transparent pricing</p>
              <h2 className="font-serif text-3xl sm:text-4xl leading-tight text-espresso mb-4">
                Less than one freelancer post. A whole month of marketing.
              </h2>
              <p className="text-sm leading-relaxed text-umber mb-8">
                Priced for real small businesses. Start free, upgrade when MarketMate becomes your weekly habit.
              </p>
              <div className="bg-parchment border border-hairline p-5 space-y-4">
                <p className="label text-clay">Small-business ROI</p>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm text-umber">Typical freelancer caption</span>
                  <span className="text-sm font-semibold text-espresso tabular-nums">₹800–₹2,000</span>
                </div>
                <div className="flex items-baseline justify-between gap-4">
                  <span className="text-sm text-umber">Agency monthly retainer</span>
                  <span className="text-sm font-semibold text-espresso tabular-nums">₹15,000+</span>
                </div>
                <div className="border-t border-hairline pt-4 flex items-baseline justify-between gap-4">
                  <span className="text-sm font-medium text-espresso">MarketMate Growth</span>
                  <span className="font-serif text-2xl text-crimson tabular-nums">₹499<span className="text-sm font-sans text-umber">/mo</span></span>
                </div>
                <p className="text-xs text-umber leading-relaxed">
                  One extra order a week from a better hook can pay for the whole month.
                </p>
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="grid md:grid-cols-3 gap-0 border border-hairline bg-ivory">
                {[
                  {
                    id: 'starter',
                    name: 'Starter',
                    price: '₹0',
                    period: 'forever',
                    desc: 'For founders getting their first consistent marketing rhythm.',
                    features: ['1 brand workspace', 'Up to 5 products', '3 AI campaigns / month', 'Instagram + WhatsApp copy', 'Weekly action sprint'],
                    cta: 'Start free',
                    featured: false,
                  },
                  {
                    id: 'growth',
                    name: 'Growth',
                    price: '₹499',
                    period: '/month',
                    desc: 'For small brands ready to turn marketing into a weekly habit.',
                    features: ['Unlimited campaigns', 'Margin-safe offer guardrails', 'All channels incl. print/poster', 'Performance log + Keep/Tweak/Drop', 'Campaign history & templates'],
                    cta: 'Choose Growth',
                    featured: true,
                  },
                  {
                    id: 'studio',
                    name: 'Studio',
                    price: '₹1,299',
                    period: '/month',
                    desc: 'For growing teams managing multiple brands or pop-up lines.',
                    features: ['Up to 5 brand workspaces', 'Team access (3 seats)', 'Seasonal playbooks', 'Priority support', 'Everything in Growth'],
                    cta: 'Choose Studio',
                    featured: false,
                  },
                ].map((plan, i) => (
                  <div
                    key={plan.id}
                    className={`p-7 flex flex-col ${i < 2 ? 'border-b md:border-b-0 md:border-r border-hairline' : ''} ${plan.featured ? 'bg-[#FBF6F1] relative' : 'bg-ivory'}`}
                  >
                    {plan.featured && (
                      <span className="absolute top-0 left-7 -translate-y-1/2 bg-crimson text-[#FAF7F2] text-[10px] font-bold tracking-[0.14em] uppercase px-3 py-1">
                        Most loved
                      </span>
                    )}
                    <p className="label text-umber mb-3">{plan.name}</p>
                    <div className="flex items-baseline gap-1 mb-2">
                      <span className="font-serif text-4xl text-espresso tabular-nums">{plan.price}</span>
                      <span className="text-sm text-umber">{plan.period}</span>
                    </div>
                    <p className="text-sm text-umber leading-relaxed mb-6 min-h-[40px]">{plan.desc}</p>
                    <ul className="space-y-3 mb-8 flex-1">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-start gap-3 text-sm text-umber">
                          <Check size={15} className="text-crimson mt-0.5 flex-shrink-0" />
                          <span>{f}</span>
                        </li>
                      ))}
                    </ul>
                    <button
                      onClick={handleStart}
                      className={plan.featured ? 'btn-primary w-full' : 'btn-secondary w-full'}
                    >
                      {plan.cta}
                    </button>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-umber/80">
                All prices in INR. No credit card required for Starter. Cancel anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="bg-parchment/60 paper-grain">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 py-16 md:py-20 text-center">
          <p className="label text-clay mb-4 justify-center">Built for independent brands</p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-tight text-espresso mb-5">
            Your next good customer is already looking. <span className="italic text-crimson">Meet them with a plan.</span>
          </h2>
          <p className="text-base text-umber leading-relaxed max-w-2xl mx-auto mb-8">
            Set up your brand, pick a product, and get your first margin-safe campaign in minutes. Try the Noor & Hue demo or start your own workspace.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <button onClick={handleStart} className="btn-primary">
              Start free workspace
              <ArrowRight size={16} />
            </button>
            <button onClick={handleDemo} className="btn-secondary">
              Explore live demo
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-hairline bg-ivory">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 py-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-serif text-xl font-semibold text-espresso">MarketMate</span>
              <span className="text-[10px] font-bold tracking-[0.16em] uppercase text-crimson">AI</span>
            </div>
            <p className="text-sm text-umber mt-2">An agency-free marketing workspace for independent brands.</p>
          </div>
          <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-umber">
            <a href="#how" className="hover:text-espresso">How it works</a>
            <a href="#pricing" className="hover:text-espresso">Pricing</a>
            <Link to="/login" className="hover:text-espresso">Sign in</Link>
          </div>
          <p className="text-xs text-umber/70">© {new Date().getFullYear()} MarketMate AI. Made with care for small businesses.</p>
        </div>
      </footer>
    </div>
  )
}
