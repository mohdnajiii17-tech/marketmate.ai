import { useMemo, useState } from 'react'
import {
  ArrowDownRight,
  ArrowUpRight,
  BarChart3,
  CheckCircle2,
  IndianRupee,
  MessageCircle,
  RefreshCw,
  ShoppingBag,
  TrendingUp,
  Users,
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import { computeRecommendation, formatINR } from '../data/seedData'

function MetricCard({ label, value, note, icon: Icon, tone = 'default' }) {
  return (
    <div className="card p-5">
      <div className="flex items-start justify-between gap-3">
        <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-umber">{label}</p>
        <div className={`h-8 w-8 flex items-center justify-center border ${tone === 'crimson' ? 'bg-[#F7ECEA] border-[#ECD7D3] text-crimson' : 'bg-parchment border-hairline text-clay'}`}>
          <Icon size={15} />
        </div>
      </div>
      <p className="mt-3 font-serif text-3xl text-espresso tabular-nums">{value}</p>
      {note && <p className="mt-2 text-xs text-umber leading-relaxed">{note}</p>}
    </div>
  )
}

function MiniBarChart({ metrics }) {
  const data = [
    { label: 'Reach', value: Number(metrics.reach) || 0, color: '#D8CBB8' },
    { label: 'Inquiries', value: Number(metrics.inquiries) || 0, color: '#C68B59' },
    { label: 'Orders', value: Number(metrics.orders) || 0, color: '#B8332A' },
  ]
  const max = Math.max(...data.map((d) => d.value), 1)
  return (
    <div className="card p-5">
      <div className="flex items-end justify-between gap-4 mb-5">
        <div>
          <p className="label text-clay mb-1">Funnel snapshot</p>
          <h3 className="font-serif text-xl text-espresso">From reach to orders</h3>
        </div>
        <p className="text-xs text-umber">This campaign</p>
      </div>
      <div className="space-y-4">
        {data.map((d) => {
          const pct = Math.max(4, (d.value / max) * 100)
          return (
            <div key={d.label}>
              <div className="flex items-baseline justify-between gap-3 mb-1.5">
                <span className="text-sm text-umber">{d.label}</span>
                <span className="text-sm font-semibold text-espresso tabular-nums">{d.value.toLocaleString('en-IN')}</span>
              </div>
              <div className="h-3 bg-parchment border border-hairline overflow-hidden">
                <div className="h-full transition-all duration-500" style={{ width: `${pct}%`, backgroundColor: d.color }} />
              </div>
            </div>
          )
        })}
      </div>
      <div className="mt-5 pt-4 border-t border-hairline grid grid-cols-2 gap-4 text-sm">
        <div>
          <p className="text-[10px] tracking-[0.1em] uppercase text-umber mb-1">Inquiry rate</p>
          <p className="font-semibold text-espresso tabular-nums">
            {metrics.reach > 0 ? ((metrics.inquiries / metrics.reach) * 100).toFixed(2) : '0.00'}%
          </p>
        </div>
        <div>
          <p className="text-[10px] tracking-[0.1em] uppercase text-umber mb-1">Inquiry → order</p>
          <p className="font-semibold text-espresso tabular-nums">
            {metrics.inquiries > 0 ? ((metrics.orders / metrics.inquiries) * 100).toFixed(1) : '0.0'}%
          </p>
        </div>
      </div>
    </div>
  )
}

function RevenueChart({ metrics }) {
  const revenue = Number(metrics.revenue) || 0
  const spend = Number(metrics.spend) || 0
  const profit = revenue - spend
  const max = Math.max(revenue, spend, 1)
  const bars = [
    { label: 'Revenue', value: revenue, color: '#B8332A' },
    { label: 'Spend', value: spend, color: '#D8CBB8' },
    { label: 'Net return', value: Math.max(profit, 0), color: '#8C4A32' },
  ]
  return (
    <div className="card p-5">
      <div className="flex items-end justify-between gap-4 mb-5">
        <div>
          <p className="label text-clay mb-1">Money view</p>
          <h3 className="font-serif text-xl text-espresso">Revenue vs. spend</h3>
        </div>
        <p className={`text-sm font-semibold tabular-nums ${profit >= 0 ? 'text-sage' : 'text-[#A0433A]'}`}>
          {profit >= 0 ? '+' : ''}{formatINR(profit)} net
        </p>
      </div>
      <div className="flex items-end gap-6 h-48 border-b border-hairline pb-0 px-2">
        {bars.map((b) => {
          const h = Math.max(6, (b.value / max) * 100)
          return (
            <div key={b.label} className="flex-1 flex flex-col items-center justify-end h-full">
              <span className="text-[11px] font-semibold text-espresso tabular-nums mb-2">{formatINR(b.value)}</span>
              <div className="w-full max-w-[72px] border border-hairline/60" style={{ height: `${h}%`, backgroundColor: b.color }} />
              <span className="mt-2 text-[11px] text-umber text-center leading-tight">{b.label}</span>
            </div>
          )
        })}
      </div>
      <p className="mt-4 text-xs text-umber leading-relaxed">
        ROI is shown as net return in ₹ (revenue minus spend). Keep spend honest — even small boosts count.
      </p>
    </div>
  )
}

const verdictStyles = {
  Keep: { badge: 'bg-[#EDF3EC] text-sage border-[#D5E2D2]', border: 'border-l-sage', icon: CheckCircle2 },
  Tweak: { badge: 'bg-[#FBF5EA] text-[#A06A2C] border-[#ECDDC2]', border: 'border-l-ochre', icon: RefreshCw },
  Drop: { badge: 'bg-[#FBF1EF] text-[#A0433A] border-[#EBCDC8]', border: 'border-l-crimson', icon: ArrowDownRight },
}

export default function PerformanceCoach() {
  const { workspace, logMetrics } = useApp()
  const { metrics, activeCampaign, products } = workspace
  const product = products.find((p) => p.id === activeCampaign.productId) || products[0]

  const [form, setForm] = useState({
    reach: String(metrics.reach ?? ''),
    inquiries: String(metrics.inquiries ?? ''),
    orders: String(metrics.orders ?? ''),
    revenue: String(metrics.revenue ?? ''),
    spend: String(metrics.spend ?? ''),
    notes: metrics.notes || '',
  })
  const [saved, setSaved] = useState(false)

  const currentMetrics = {
    reach: Number(metrics.reach) || 0,
    inquiries: Number(metrics.inquiries) || 0,
    orders: Number(metrics.orders) || 0,
    revenue: Number(metrics.revenue) || 0,
    spend: Number(metrics.spend) || 0,
    notes: metrics.notes || '',
  }

  const recommendation = useMemo(() => computeRecommendation(currentMetrics), [metrics])

  const netReturn = currentMetrics.revenue - currentMetrics.spend
  const roiPct = currentMetrics.spend > 0 ? ((netReturn / currentMetrics.spend) * 100) : null

  const onSubmit = (e) => {
    e.preventDefault()
    logMetrics({
      reach: Number(form.reach) || 0,
      inquiries: Number(form.inquiries) || 0,
      orders: Number(form.orders) || 0,
      revenue: Number(form.revenue) || 0,
      spend: Number(form.spend) || 0,
      notes: form.notes,
      loggedAt: new Date().toISOString().slice(0, 10),
    })
    setSaved(true)
    setTimeout(() => setSaved(false), 1800)
  }

  const VIcon = verdictStyles[recommendation.verdict]?.icon || RefreshCw

  return (
    <div className="space-y-8 max-w-[1400px]">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <p className="label text-clay mb-2">Performance & Coach</p>
          <h1 className="font-serif text-3xl sm:text-4xl text-espresso leading-tight">
            See what worked. <span className="italic text-crimson">Do more of it.</span>
          </h1>
          <p className="mt-2 text-sm text-umber max-w-2xl leading-relaxed">
            Log simple numbers, understand the funnel, and get a clear Keep / Tweak / Drop call for your next week.
          </p>
        </div>
        <div className="text-sm text-umber">
          <span className="text-espresso font-medium">{product?.name}</span>
          <span className="mx-2 text-hairline">|</span>
          <span>Last logged: {metrics.loggedAt || '—'}</span>
        </div>
      </div>

      {/* Metric cards */}
      <div className="grid sm:grid-cols-2 xl:grid-cols-4 gap-4">
        <MetricCard
          label="Reach"
          value={currentMetrics.reach.toLocaleString('en-IN')}
          note="People who saw your post or message."
          icon={Users}
        />
        <MetricCard
          label="Inquiries / Clicks"
          value={currentMetrics.inquiries.toLocaleString('en-IN')}
          note={`${currentMetrics.reach > 0 ? ((currentMetrics.inquiries / currentMetrics.reach) * 100).toFixed(2) : '0.00'}% of reach showed interest.`}
          icon={MessageCircle}
        />
        <MetricCard
          label="Orders"
          value={currentMetrics.orders.toLocaleString('en-IN')}
          note={`${currentMetrics.inquiries > 0 ? ((currentMetrics.orders / currentMetrics.inquiries) * 100).toFixed(1) : '0.0'}% of inquiries converted.`}
          icon={ShoppingBag}
        />
        <MetricCard
          label="ROI (net return)"
          value={`${netReturn >= 0 ? '+' : ''}${formatINR(netReturn)}`}
          note={roiPct === null ? 'Add spend to calculate ROI %.' : `${roiPct.toFixed(0)}% return on ${formatINR(currentMetrics.spend)} spend.`}
          icon={IndianRupee}
          tone="crimson"
        />
      </div>

      <div className="grid xl:grid-cols-12 gap-6">
        <div className="xl:col-span-7 space-y-6">
          <div className="grid md:grid-cols-2 gap-6">
            <MiniBarChart metrics={currentMetrics} />
            <RevenueChart metrics={currentMetrics} />
          </div>

          {/* Recommendation */}
          <section className={`card p-6 border-l-2 ${verdictStyles[recommendation.verdict]?.border || 'border-l-hairline'}`}>
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <p className="label text-clay mb-2">Coach recommendation</p>
                <div className="flex items-center gap-3 mb-2">
                  <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-bold tracking-[0.08em] uppercase border ${verdictStyles[recommendation.verdict]?.badge}`}>
                    <VIcon size={13} />
                    {recommendation.verdict}
                  </span>
                  <span className="text-xs text-umber">Based on your logged numbers</span>
                </div>
                <h2 className="font-serif text-2xl text-espresso leading-snug">{recommendation.headline}</h2>
              </div>
            </div>
            <p className="text-sm text-umber leading-relaxed mb-5 max-w-3xl">{recommendation.reason}</p>
            <div className="bg-parchment/60 border border-hairline p-5">
              <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-umber mb-3">Next actions</p>
              <ul className="space-y-3">
                {recommendation.actions.map((a, i) => (
                  <li key={i} className="flex gap-3 text-sm text-espresso">
                    <span className="font-serif text-crimson mt-0.5">{i + 1}.</span>
                    <span className="leading-relaxed text-umber">{a}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="mt-5 grid sm:grid-cols-3 gap-4 pt-4 border-t border-hairline text-sm">
              <div>
                <p className="text-[10px] tracking-[0.1em] uppercase text-umber mb-1">Inquiry rate</p>
                <p className="font-semibold text-espresso tabular-nums">{recommendation.inquiryRate.toFixed(2)}%</p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.1em] uppercase text-umber mb-1">Conversion rate</p>
                <p className="font-semibold text-espresso tabular-nums">{recommendation.conversionRate.toFixed(1)}%</p>
              </div>
              <div>
                <p className="text-[10px] tracking-[0.1em] uppercase text-umber mb-1">ROI</p>
                <p className="font-semibold text-espresso tabular-nums">{recommendation.roi === null ? '—' : `${recommendation.roi.toFixed(0)}%`}</p>
              </div>
            </div>
          </section>
        </div>

        {/* Log form */}
        <div className="xl:col-span-5">
          <section className="card p-6 sticky top-24">
            <div className="flex items-start justify-between gap-3 mb-5">
              <div>
                <p className="label text-clay mb-1">Log campaign results</p>
                <h2 className="font-serif text-2xl text-espresso">Update this week's numbers</h2>
                <p className="text-sm text-umber mt-1">Be honest and approximate — direction matters more than perfection.</p>
              </div>
              {saved && <span className="text-xs font-semibold text-sage">Saved</span>}
            </div>
            <form onSubmit={onSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="label mb-1.5">Reach</label>
                  <input className="input tabular-nums" type="number" min="0" value={form.reach} onChange={(e) => setForm({ ...form, reach: e.target.value })} />
                </div>
                <div>
                  <label className="label mb-1.5">Inquiries / clicks</label>
                  <input className="input tabular-nums" type="number" min="0" value={form.inquiries} onChange={(e) => setForm({ ...form, inquiries: e.target.value })} />
                </div>
                <div>
                  <label className="label mb-1.5">Orders</label>
                  <input className="input tabular-nums" type="number" min="0" value={form.orders} onChange={(e) => setForm({ ...form, orders: e.target.value })} />
                </div>
                <div>
                  <label className="label mb-1.5">Revenue (₹)</label>
                  <input className="input tabular-nums" type="number" min="0" value={form.revenue} onChange={(e) => setForm({ ...form, revenue: e.target.value })} />
                </div>
                <div className="col-span-2">
                  <label className="label mb-1.5">Spend (₹) <span className="normal-case tracking-normal text-umber/70 font-normal">(ads, boosts, printing — optional)</span></label>
                  <input className="input tabular-nums" type="number" min="0" value={form.spend} onChange={(e) => setForm({ ...form, spend: e.target.value })} />
                </div>
                <div className="col-span-2">
                  <label className="label mb-1.5">Notes (what you noticed)</label>
                  <textarea className="input min-h-[100px]" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="e.g. Reel got saves but WhatsApp converted better. Shade questions came up a lot." />
                </div>
              </div>
              <button type="submit" className="btn-primary w-full">
                <TrendingUp size={16} />
                Save results & update recommendation
              </button>
            </form>
            <div className="mt-5 pt-4 border-t border-hairline">
              <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-umber mb-2">Quick read</p>
              <div className="space-y-2 text-xs text-umber leading-relaxed">
                <p className="flex gap-2"><span className="text-sage font-semibold">Keep</span> when conversion is strong — repeat the angle.</p>
                <p className="flex gap-2"><span className="text-[#A06A2C] font-semibold">Tweak</span> when interest or conversion is leaking — fix the hook or offer.</p>
                <p className="flex gap-2"><span className="text-crimson font-semibold">Drop</span> when signal is weak — move on fast.</p>
              </div>
            </div>
          </section>
        </div>
      </div>
    </div>
  )
}
