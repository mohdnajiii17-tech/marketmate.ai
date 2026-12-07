import { useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router-dom'
import {
  BarChart3,
  BookOpen,
  CalendarCheck,
  ChevronRight,
  LayoutGrid,
  LogOut,
  Menu,
  Sparkles,
  Store,
  X,
} from 'lucide-react'
import { useApp } from '../context/AppContext'

const navItems = [
  { to: '/app', end: true, label: 'Business & Products', icon: Store, note: 'Catalogue & brand voice' },
  { to: '/app/studio', end: false, label: 'Audience & Offer Studio', icon: Sparkles, note: 'Hooks, offers & copy' },
  { to: '/app/planner', end: false, label: 'Campaign Planner', icon: CalendarCheck, note: '15-min weekly sprint' },
  { to: '/app/performance', end: false, label: 'Performance & Coach', icon: BarChart3, note: 'Log results & learn' },
]

function StrategyDrawer({ open, onClose, business }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50">
      <div className="absolute inset-0 bg-espresso/30" onClick={onClose} aria-hidden="true" />
      <aside className="absolute right-0 top-0 bottom-0 w-full max-w-xl bg-ivory border-l border-hairline shadow-xl overflow-y-auto">
        <div className="sticky top-0 bg-ivory/95 backdrop-blur border-b border-hairline px-6 py-4 flex items-center justify-between">
          <div>
            <p className="label text-clay">Business strategy</p>
            <h2 className="font-serif text-2xl text-espresso mt-1">The MarketMate pitch</h2>
          </div>
          <button onClick={onClose} className="p-2 text-umber hover:text-espresso hover:bg-parchment" aria-label="Close drawer">
            <X size={20} />
          </button>
        </div>
        <div className="p-6 space-y-8">
          <section>
            <p className="label mb-2">The problem</p>
            <p className="text-[15px] leading-relaxed text-umber">
              Independent brands like <span className="text-espresso font-medium">{business.name}</span> don't need another generic "AI caption generator."
              They need a marketing brain that understands their margins, their stock, their local calendar, and the real reasons customers hesitate —
              then turns that into a plan they can actually execute in 15 minutes a week.
            </p>
          </section>
          <section>
            <p className="label mb-2">Who it's for</p>
            <p className="text-[15px] leading-relaxed text-umber">
              Solo founders and tiny teams running indie beauty, food, fashion, or lifestyle businesses in India — selling on Instagram, WhatsApp, and at pop-ups —
              who can't afford an agency but still want thoughtful, on-brand marketing.
            </p>
          </section>
          <section>
            <p className="label mb-2">Why this is different</p>
            <ul className="space-y-3">
              {[
                ['Margin-safe by design', 'Every offer is checked against your actual unit cost and your "never discount below" rule — so growth never eats your profit.'],
                ['Objection-first, not template-first', 'We start with what stops a buyer, then write the hook that answers it. That\'s what converts.'],
                ['Built for how you actually sell', 'One campaign becomes an Instagram caption, a WhatsApp broadcast, and an in-store poster — not three separate chores.'],
                ['A loop, not a one-off', 'Log results, get a Keep/Tweak/Drop call, and the next week gets sharper.'],
              ].map(([title, body]) => (
                <li key={title} className="flex gap-3">
                  <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-crimson flex-shrink-0" />
                  <div>
                    <p className="text-sm font-semibold text-espresso">{title}</p>
                    <p className="text-sm text-umber mt-0.5 leading-relaxed">{body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
          <section className="bg-parchment border border-hairline p-5">
            <p className="label mb-2">Business model</p>
            <div className="space-y-3 text-sm text-umber">
              <p><span className="font-semibold text-espresso">Free (₹0)</span> — 1 brand, 5 products, 3 AI campaigns/month. Enough to feel the value.</p>
              <p><span className="font-semibold text-espresso">Growth (₹499/mo)</span> — unlimited campaigns, WhatsApp + poster formats, performance history, margin guardrails.</p>
              <p><span className="font-semibold text-espresso">Studio (₹1,299/mo)</span> — up to 5 brands, team access, seasonal playbooks, priority support.</p>
            </div>
            <p className="text-xs text-umber/80 mt-4 leading-relaxed">
              Why it works: priced below a single freelancer post (₹800–₹2,000) but delivers a full weekly plan. Low churn because the workspace holds your products, rules, and learnings.
            </p>
          </section>
          <section>
            <p className="label mb-2">The 30-second pitch</p>
            <blockquote className="font-serif text-xl leading-relaxed text-espresso border-l-2 border-crimson pl-4">
              “MarketMate AI is the marketing workspace for independent brands. It knows your margins, your products, and your customers’ objections —
              and turns them into a campaign you can post, send, and print in 15 minutes. No agency. No guesswork. Just marketing that actually fits your business.”
            </blockquote>
          </section>
        </div>
      </aside>
    </div>
  )
}

export default function WorkspaceLayout() {
  const { user, workspace, logout, resetDemo } = useApp()
  const navigate = useNavigate()
  const location = useLocation()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [strategyOpen, setStrategyOpen] = useState(false)

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  const current = navItems.find((n) => (n.end ? location.pathname === n.to : location.pathname.startsWith(n.to)))

  return (
    <div className="min-h-screen bg-linen text-espresso flex">
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-ivory/95 backdrop-blur border-b border-hairline px-4 py-3 flex items-center justify-between">
        <button onClick={() => setMobileOpen(true)} className="p-2 -ml-2 text-espresso" aria-label="Open menu">
          <Menu size={22} />
        </button>
        <div className="flex items-center gap-2">
          <span className="font-serif text-lg font-semibold tracking-tight text-espresso">MarketMate</span>
          <span className="text-[10px] font-bold tracking-[0.14em] uppercase text-crimson mt-0.5">AI</span>
        </div>
        <button onClick={() => setStrategyOpen(true)} className="p-2 -mr-2 text-umber" aria-label="Open strategy">
          <BookOpen size={20} />
        </button>
      </div>

      {/* Mobile sidebar overlay */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-espresso/30" onClick={() => setMobileOpen(false)} />
          <div className="absolute left-0 top-0 bottom-0 w-[300px] bg-ivory border-r border-hairline overflow-y-auto">
            <SidebarContent
              business={workspace.business}
              user={user}
              currentPath={location.pathname}
              onNavigate={() => setMobileOpen(false)}
              onLogout={handleLogout}
              onStrategy={() => { setMobileOpen(false); setStrategyOpen(true); }}
              onReset={resetDemo}
            />
          </div>
        </div>
      )}

      {/* Desktop sidebar */}
      <aside className="hidden lg:flex lg:flex-col lg:w-[280px] lg:flex-shrink-0 border-r border-hairline bg-ivory/60 sticky top-0 h-screen overflow-y-auto">
        <SidebarContent
          business={workspace.business}
          user={user}
          currentPath={location.pathname}
          onNavigate={() => {}}
          onLogout={handleLogout}
          onStrategy={() => setStrategyOpen(true)}
          onReset={resetDemo}
        />
      </aside>

      {/* Main content */}
      <div className="flex-1 min-w-0">
        <div className="lg:hidden h-14" /> {/* spacer for mobile top bar */}
        {/* Desktop top context bar */}
        <header className="hidden lg:flex items-center justify-between px-8 py-4 border-b border-hairline bg-linen/80 backdrop-blur sticky top-0 z-20">
          <div>
            <p className="text-[11px] font-semibold tracking-[0.14em] uppercase text-umber">
              {workspace.business.name} <span className="text-hairline mx-2">/</span> <span className="text-clay">{current?.label || 'Workspace'}</span>
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setStrategyOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-2 text-xs font-semibold tracking-wide text-umber border border-hairline hover:border-crimson/40 hover:text-crimson bg-ivory transition-colors"
            >
              <BookOpen size={14} />
              Strategy &amp; pitch
            </button>
            <div className="h-5 w-px bg-hairline mx-1" />
            <div className="text-right">
              <p className="text-xs font-semibold text-espresso">{user?.name}</p>
              <p className="text-[11px] text-umber">{user?.isDemo ? 'Demo workspace' : 'Your workspace'}</p>
            </div>
          </div>
        </header>

        <main className="p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      <StrategyDrawer open={strategyOpen} onClose={() => setStrategyOpen(false)} business={workspace.business} />
    </div>
  )
}

function SidebarContent({ business, user, currentPath, onNavigate, onLogout, onStrategy, onReset }) {
  return (
    <div className="flex flex-col min-h-full">
      <div className="px-6 py-6 border-b border-hairline">
        <div className="flex items-baseline gap-2">
          <span className="font-serif text-2xl font-semibold tracking-tight text-espresso">MarketMate</span>
          <span className="text-[11px] font-bold tracking-[0.16em] uppercase text-crimson">AI</span>
        </div>
        <p className="mt-2 text-xs text-umber leading-relaxed">Your agency-free marketing workspace.</p>
      </div>

      <div className="px-5 py-5 border-b border-hairline">
        <p className="label mb-2">Workspace</p>
        <p className="font-serif text-lg text-espresso leading-snug">{business.name}</p>
        <p className="text-xs text-umber mt-1">{business.category}</p>
      </div>

      <nav className="px-3 py-4 flex-1">
        <p className="px-3 mb-2 label">Plan &amp; grow</p>
        <ul className="space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            const active = item.end ? currentPath === item.to : currentPath.startsWith(item.to)
            return (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.end}
                  onClick={onNavigate}
                  className={() =>
                    `group flex items-start gap-3 px-3 py-3 rounded-sm transition-colors border-l-2 ${
                      active
                        ? 'bg-parchment border-crimson text-espresso'
                        : 'border-transparent text-umber hover:bg-parchment/70 hover:text-espresso'
                    }`
                  }
                >
                  <Icon size={18} className={`mt-0.5 flex-shrink-0 ${active ? 'text-crimson' : 'text-umber group-hover:text-espresso'}`} />
                  <span className="min-w-0">
                    <span className={`block text-sm font-semibold leading-snug ${active ? 'text-espresso' : ''}`}>{item.label}</span>
                    <span className="block text-[11px] text-umber mt-0.5">{item.note}</span>
                  </span>
                </NavLink>
              </li>
            )
          })}
        </ul>

        <div className="mt-6 pt-5 border-t border-hairline">
          <p className="px-3 mb-2 label">More</p>
          <button
            onClick={onStrategy}
            className="w-full group flex items-start gap-3 px-3 py-3 rounded-sm transition-colors border-l-2 border-transparent text-umber hover:bg-parchment/70 hover:text-espresso"
          >
            <BookOpen size={18} className="mt-0.5 flex-shrink-0 text-umber group-hover:text-espresso" />
            <span className="min-w-0 text-left">
              <span className="block text-sm font-semibold leading-snug">Strategy &amp; pitch</span>
              <span className="block text-[11px] text-umber mt-0.5">The business case</span>
            </span>
          </button>
        </div>
      </nav>

      <div className="px-5 py-5 border-t border-hairline space-y-3">
        {user?.isDemo && (
          <button
            onClick={onReset}
            className="w-full text-left text-[11px] font-semibold tracking-wide text-clay hover:text-crimson transition-colors"
          >
            Reset demo data
          </button>
        )}
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="text-sm font-semibold text-espresso truncate">{user?.name}</p>
            <p className="text-[11px] text-umber truncate">{user?.email}</p>
          </div>
          <button
            onClick={onLogout}
            className="p-2 text-umber hover:text-crimson hover:bg-parchment transition-colors flex-shrink-0"
            aria-label="Log out"
            title="Log out"
          >
            <LogOut size={18} />
          </button>
        </div>
      </div>
    </div>
  )
}
