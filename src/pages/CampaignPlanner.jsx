import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, CalendarCheck, CheckCircle2, Clock, RefreshCw, RotateCcw } from 'lucide-react'
import { useApp } from '../context/AppContext'
import { GOALS, buildWeeklySprint } from '../data/seedData'

export default function CampaignPlanner() {
  const { workspace, toggleSprintTask, resetSprint } = useApp()
  const { sprint, products, activeCampaign } = workspace
  const product = products.find((p) => p.id === activeCampaign.productId) || products[0]
  const goalLabel = GOALS.find((g) => g.id === activeCampaign.goal)?.label || 'Campaign'

  const stats = useMemo(() => {
    const all = sprint.flatMap((d) => d.tasks)
    const done = all.filter((t) => t.done).length
    const total = all.length
    const minutes = all.reduce((sum, t) => sum + (t.minutes || 0), 0)
    const minutesDone = all.filter((t) => t.done).reduce((sum, t) => sum + (t.minutes || 0), 0)
    const pct = total === 0 ? 0 : Math.round((done / total) * 100)
    return { done, total, minutes, minutesDone, pct }
  }, [sprint])

  const handleReset = () => {
    resetSprint(product, goalLabel)
  }

  const handleFresh = () => {
    // rebuild from scratch (same as reset, but explicit)
    resetSprint(product, goalLabel)
  }

  return (
    <div className="space-y-8 max-w-[1200px]">
      <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4">
        <div>
          <p className="label text-clay mb-2">Campaign Planner</p>
          <h1 className="font-serif text-3xl sm:text-4xl text-espresso leading-tight">
            Your 15-minute weekly action sprint.
          </h1>
          <p className="mt-2 text-sm text-umber max-w-2xl leading-relaxed">
            A small plan you can actually finish. Four touchpoints, grouped by day and channel — so your marketing keeps moving without taking over your week.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button onClick={handleReset} className="btn-ghost text-xs border border-hairline bg-ivory">
            <RotateCcw size={14} /> Reset checklist
          </button>
          <button onClick={handleFresh} className="btn-secondary text-xs px-4 py-2">
            <RefreshCw size={14} /> Regenerate sprint
          </button>
        </div>
      </div>

      {/* Context + progress */}
      <div className="grid lg:grid-cols-12 gap-6">
        <section className="lg:col-span-8 card p-6">
          <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4 mb-5">
            <div>
              <p className="label text-clay mb-1">This week's focus</p>
              <h2 className="font-serif text-2xl text-espresso">{product?.name || 'Your product'}</h2>
              <p className="text-sm text-umber mt-1">
                Goal: <span className="text-espresso font-medium">{goalLabel}</span>
                <span className="mx-2 text-hairline">|</span>
                <span className="inline-flex items-center gap-1"><Clock size={13} /> {stats.minutes} min total</span>
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p className="text-[10px] font-semibold tracking-[0.12em] uppercase text-umber mb-1">Progress</p>
              <p className="font-serif text-3xl text-espresso tabular-nums">
                {stats.done}<span className="text-umber text-xl">/{stats.total}</span>
              </p>
              <p className="text-xs text-umber mt-1">{stats.minutesDone} of {stats.minutes} min done</p>
            </div>
          </div>

          {/* Progress bar */}
          <div className="mb-6">
            <div className="h-2 bg-parchment border border-hairline overflow-hidden">
              <div
                className="h-full bg-crimson transition-all duration-500"
                style={{ width: `${stats.pct}%` }}
              />
            </div>
            <div className="mt-2 flex items-center justify-between text-[11px] text-umber">
              <span>{stats.pct}% complete</span>
              {stats.pct === 100 ? (
                <span className="inline-flex items-center gap-1 text-sage font-semibold"><CheckCircle2 size={13} /> Sprint complete — nice work</span>
              ) : (
                <span>{stats.total - stats.done} task{stats.total - stats.done === 1 ? '' : 's'} to go</span>
              )}
            </div>
          </div>

          {/* Sprint days */}
          <div className="space-y-6">
            {sprint.map((day) => {
              const dayDone = day.tasks.every((t) => t.done)
              return (
                <div key={day.day} className="border border-hairline bg-ivory/60">
                  <div className="px-5 py-4 border-b border-hairline bg-parchment/50 flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className={`h-8 w-8 flex items-center justify-center border ${dayDone ? 'bg-crimson border-crimson text-ivory' : 'bg-linen border-hairline text-umber'}`}>
                        <CalendarCheck size={15} />
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-espresso">{day.day}</p>
                        <p className="text-[11px] text-umber">{day.focus}</p>
                      </div>
                    </div>
                    <span className="text-[11px] text-umber tabular-nums">
                      {day.tasks.filter((t) => t.done).length}/{day.tasks.length} done
                    </span>
                  </div>
                  <ul className="divide-y divide-hairline/70">
                    {day.tasks.map((task) => (
                      <li key={task.id} className="px-5 py-4 flex items-start gap-4">
                        <label className="mt-0.5 inline-flex items-start gap-3 cursor-pointer flex-1 min-w-0">
                          <input
                            type="checkbox"
                            checked={task.done}
                            onChange={() => toggleSprintTask(task.id)}
                            className="mt-0.5 flex-shrink-0"
                          />
                          <span className="min-w-0">
                            <span className={`block text-sm leading-relaxed ${task.done ? 'text-umber/60 line-through decoration-hairline' : 'text-espresso'}`}>
                              {task.text}
                            </span>
                            <span className="mt-1.5 flex flex-wrap items-center gap-2">
                              <span className="text-[10px] tracking-[0.08em] uppercase px-2 py-0.5 bg-parchment border border-hairline/70 text-clay">
                                {task.channel}
                              </span>
                              <span className="text-[11px] text-umber inline-flex items-center gap-1">
                                <Clock size={11} /> {task.minutes} min
                              </span>
                            </span>
                          </span>
                        </label>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </section>

        {/* Side panel */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="card p-5">
            <p className="label text-clay mb-3">How to use this sprint</p>
            <ol className="space-y-3 text-sm text-umber leading-relaxed">
              <li className="flex gap-3"><span className="font-serif text-crimson">1.</span><span>Keep it small. The goal is consistency, not perfection.</span></li>
              <li className="flex gap-3"><span className="font-serif text-crimson">2.</span><span>Post and send on the planned days — then stop. Don't overthink.</span></li>
              <li className="flex gap-3"><span className="font-serif text-crimson">3.</span><span>On Sunday, log your results so MarketMate can tell you what to keep, tweak, or drop.</span></li>
            </ol>
          </div>

          <div className="card p-5 bg-parchment/50">
            <p className="label text-clay mb-2">Connected campaign</p>
            <p className="font-serif text-xl text-espresso mb-1">{product?.name}</p>
            <p className="text-sm text-umber mb-4">{goalLabel}</p>
            <div className="space-y-2">
              <Link to="/app/studio" className="btn-secondary w-full text-xs justify-center">
                Edit campaign & copy
                <ArrowRight size={14} />
              </Link>
              <Link to="/app/performance" className="btn-ghost w-full text-xs justify-center border border-hairline bg-ivory">
                Log results & get advice
                <ArrowRight size={14} />
              </Link>
            </div>
          </div>

          <div className="card p-5">
            <p className="label text-clay mb-2">A good week looks like</p>
            <ul className="space-y-2 text-sm text-umber">
              <li className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-crimson flex-shrink-0" />1 clear offer, not 5.</li>
              <li className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-crimson flex-shrink-0" />1 Reel, 1 WhatsApp nudge, 1 follow-up.</li>
              <li className="flex gap-2"><span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-crimson flex-shrink-0" />10 minutes of honest review.</li>
            </ul>
          </div>
        </aside>
      </div>
    </div>
  )
}
