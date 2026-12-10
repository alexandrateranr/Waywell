import { useEffect, useState } from 'react'
import BottomNav, { type NavTab } from '../components/BottomNav'
import {
  SAMPLE_PRODUCTS,
  type DecodedProduct,
} from './ProductDecodeScreen'

type GoalId = 'lose' | 'muscle' | 'healthy'
type Panel = 'plan' | 'quiz' | 'coach' | null

interface HomeScreenProps {
  initialTab?: NavTab
  onOpenLoseWeight?: () => void
  onOpenGainMuscle?: () => void
  onOpenEatHealthy?: () => void
  onOpenPlanQuiz?: () => void
  onOpenGuides?: () => void
  onDecodeProduct?: (product: DecodedProduct) => void
}

const GOALS: { id: GoalId; label: string; plan: string; focus: string }[] = [
  {
    id: 'lose',
    label: 'Lose Weight',
    plan: 'Lose Weight Plan',
    focus: 'LOSE WEIGHT',
  },
  {
    id: 'muscle',
    label: 'Gain Muscle',
    plan: 'Gain Muscle Plan',
    focus: 'GAIN MUSCLE',
  },
  {
    id: 'healthy',
    label: 'Eat Healthy',
    plan: 'Eat Healthy Plan',
    focus: 'EAT HEALTHY',
  },
]

export default function HomeScreen({
  initialTab = 'home',
  onOpenLoseWeight,
  onOpenGainMuscle,
  onOpenEatHealthy,
  onOpenPlanQuiz,
  onOpenGuides,
  onDecodeProduct,
}: HomeScreenProps) {
  const [goalId, setGoalId] = useState<GoalId>('lose')
  const [tab, setTab] = useState<NavTab>(initialTab)
  const [plusOpen, setPlusOpen] = useState(false)
  const [panel, setPanel] = useState<Panel>(null)
  const [ouraLinked, setOuraLinked] = useState(false)
  const [coachNote, setCoachNote] = useState('')
  const [coachReply, setCoachReply] = useState<string | null>(null)
  const [quizStep, setQuizStep] = useState(0)

  useEffect(() => {
    setTab(initialTab)
  }, [initialTab])

  const goal = GOALS.find((item) => item.id === goalId) ?? GOALS[0]
  const consumed = 1240
  const target = 1750
  const remaining = target - consumed
  const progress = (consumed / target) * 100

  function openScan() {
    setPlusOpen(false)
    setPanel(null)
    setTab('scan')
  }

  function handleTabChange(next: NavTab) {
    setPlusOpen(false)
    setPanel(null)
    if (next === 'guides' && onOpenGuides) {
      onOpenGuides()
      return
    }
    setTab(next)
  }

  function handleGoalClick(id: GoalId) {
    setGoalId(id)
    if (id === 'lose') {
      onOpenLoseWeight?.()
    } else if (id === 'muscle') {
      onOpenGainMuscle?.()
    } else if (id === 'healthy') {
      onOpenEatHealthy?.()
    }
  }

  return (
    <div className="relative h-full w-full bg-oat">
      {tab === 'home' && (
        <div className="h-full overflow-hidden">
          <header className="flex items-center justify-between px-[22px] pt-[64px]">
            <p className="text-[12px] font-medium text-muted">Friday, Dec 4 · {goal.plan}</p>
            <span className="inline-flex h-6 min-w-[55px] items-center justify-center rounded-full bg-amber-bg px-2 text-[12px] font-bold text-amber-text">
              🔥 5d
            </span>
          </header>
          <h1 className="mt-1.5 px-[17px] font-display text-[22px] font-bold leading-normal text-ink">
            Good Morning, Alex
          </h1>

          <section className="relative mx-[22px] mt-[26px] h-[136px] rounded-[20px] border border-border bg-white px-4 pt-[14px]">
            <div className="flex items-start justify-between">
              <p className="text-[10px] font-bold tracking-[0.02em] text-muted">TODAY’S OVERVIEW</p>
              <button
                type="button"
                onClick={() => setPanel('plan')}
                className="text-[12px] font-semibold text-sage"
              >
                View Plan →
              </button>
            </div>
            <div className="mt-[10px] flex items-end justify-between">
              <p className="flex items-baseline gap-1.5">
                <span className="font-display text-[26px] font-bold leading-none text-ink">1,240</span>
                <span className="text-[13px] text-muted">/ 1,750 kcal</span>
              </p>
              <p className="text-[12px] font-semibold text-sage">{remaining} left</p>
            </div>
            <div className="mt-[18px] h-2 w-full overflow-hidden rounded-full bg-border">
              <div className="h-full rounded-full bg-sage" style={{ width: `${progress}%` }} />
            </div>
          </section>

          <div className="mt-8 flex justify-between px-[13px]">
            {GOALS.map((item) => {
              const selected = item.id === goalId
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleGoalClick(item.id)}
                  className={`flex h-[51px] w-[110px] items-center justify-center rounded-full px-[9px] py-2 text-[12px] ${
                    selected ? 'bg-sage text-white' : 'bg-pill text-ink'
                  }`}
                >
                  {item.label}
                </button>
              )
            })}
          </div>

          <section className="mx-[11px] mt-[38px] flex h-[165px] flex-col items-center rounded-[20px] bg-sage px-4 pt-[17px] text-center">
            <h2 className="font-display text-[20px] font-bold text-white">Scan any barcode</h2>
            <p className="mt-2 max-w-[300px] text-[13px] leading-normal text-sage-mist">
              See what’s inside and how each ingredient acts
              <br />
              in your body
            </p>
            <button
              type="button"
              onClick={openScan}
              className="mt-[18px] rounded-full bg-white px-3 py-2.5 text-[13px] font-semibold text-ink"
            >
              Scan Barcode ↗
            </button>
          </section>

          <section className="mx-[19px] mt-[30px] h-[139px] rounded-[20px] border border-border bg-white px-[19px] pt-[22px]">
            <div className="flex items-center justify-between">
              <p className="text-[10px] font-bold text-muted">❤️ APPLE HEALTH · SYNCED</p>
              <button
                type="button"
                onClick={() => setOuraLinked((open) => !open)}
                className="rounded-full bg-sage-soft px-2 py-[3px] text-[10px] font-semibold text-sage"
              >
                {ouraLinked ? 'Oura / WHOOP ✓' : 'Oura / WHOOP +'}
              </button>
            </div>
            <div className="mt-[14px] grid grid-cols-3 gap-2">
              <div>
                <p className="font-display text-[15px] font-bold text-ink">420 kcal</p>
                <p className="mt-0.5 text-[11px] text-muted">Active Burn</p>
              </div>
              <div>
                <p className="font-display text-[15px] font-bold text-ink">7h 42m</p>
                <p className="mt-0.5 text-[11px] text-muted">Sleep · {ouraLinked ? '92%' : '86%'}</p>
              </div>
              <div>
                <p className="font-display text-[15px] font-bold text-ink">8,420</p>
                <p className="mt-0.5 text-[11px] text-muted">Steps Today</p>
              </div>
            </div>
            <p className="mt-[10px] text-[11px] font-medium text-sage">
              ✦ High burn today - add +15g carbs at dinner if hungry
            </p>
          </section>
        </div>
      )}

      {tab === 'scan' && (
        <div className="flex h-full flex-col bg-sage px-8 pb-[90px] pt-[120px] text-center text-white">
          <h1 className="font-display text-[28px] font-bold">Scan any barcode</h1>
          <p className="mt-3 text-[14px] text-sage-mist">
            Point your camera at a package to see ingredients, macros, and how they fit {goal.plan}.
          </p>
          <div className="mx-auto mt-10 h-[220px] w-[220px] rounded-[28px] border-2 border-white/40" />
          <div className="mx-auto mt-8 flex flex-col items-center gap-2.5">
            <button
              type="button"
              onClick={() => onDecodeProduct?.(SAMPLE_PRODUCTS[0])}
              className="rounded-full bg-sage-soft px-4 py-2 text-[12px] font-semibold text-ink"
            >
              Preview Decode: {SAMPLE_PRODUCTS[0].name} →
            </button>
            <button
              type="button"
              onClick={() => setTab('home')}
              className="rounded-full bg-white px-5 py-3 text-[13px] font-semibold text-ink"
            >
              Close scanner
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        onClick={() => setPlusOpen((open) => !open)}
        className="absolute right-[11px] bottom-[74px] z-40 flex h-[43px] w-[46px] items-center justify-center rounded-full bg-sage-soft text-[25px] font-light leading-none text-black"
        aria-label={plusOpen ? 'Close menu' : 'Open plus menu'}
      >
        {plusOpen ? <span className="text-[18px] leading-none">✕</span> : '+'}
      </button>

      {plusOpen && (
        <>
          <button
            type="button"
            aria-label="Dismiss menu"
            onClick={() => setPlusOpen(false)}
            className="absolute inset-0 z-20 bg-ink/50"
          />
          <div className="absolute inset-x-[11px] bottom-[114px] z-30 rounded-[28px] bg-white px-5 py-4 shadow-[0_12px_40px_rgba(28,36,32,0.12)]">
            <button
              type="button"
              onClick={() => {
                setPlusOpen(false)
                if (onOpenPlanQuiz) {
                  onOpenPlanQuiz()
                  return
                }
                setQuizStep(0)
                setPanel('quiz')
              }}
              className="flex w-full items-start gap-3 py-2.5 text-left"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sage-soft font-display text-[15px] font-bold text-sage">
                ✦
              </span>
              <span>
                <span className="block text-[14px] font-bold text-ink">Find My Perfect Plan</span>
                <span className="mt-0.5 block text-[12px] text-muted">
                  Take a quick quiz to see what plan best fits you
                </span>
              </span>
            </button>
            <button
              type="button"
              onClick={() => {
                setPlusOpen(false)
                setCoachReply(null)
                setPanel('coach')
              }}
              className="flex w-full items-start gap-3 py-2.5 text-left"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sage-soft text-[12px] font-bold text-sage">
                AI
              </span>
              <span>
                <span className="block text-[14px] font-bold text-ink">AI Nutrition &amp; Ingredient Coach</span>
                <span className="mt-0.5 block text-[12px] text-muted">
                  Ask how ingredients, macros, or swaps fit your goal
                </span>
              </span>
            </button>
            <button
              type="button"
              onClick={openScan}
              className="flex w-full items-start gap-3 py-2.5 text-left"
            >
              <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-sage-soft text-sage">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <rect x="3.2" y="3.2" width="5.4" height="5.4" rx="1.1" stroke="currentColor" strokeWidth="1.6" />
                  <rect x="11.4" y="3.2" width="5.4" height="5.4" rx="1.1" stroke="currentColor" strokeWidth="1.6" />
                  <rect x="3.2" y="11.4" width="5.4" height="5.4" rx="1.1" stroke="currentColor" strokeWidth="1.6" />
                  <rect x="11.4" y="11.4" width="5.4" height="5.4" rx="1.1" stroke="currentColor" strokeWidth="1.6" />
                </svg>
              </span>
              <span>
                <span className="block text-[14px] font-bold text-ink">Scan Barcode or Log Meal</span>
                <span className="mt-0.5 block text-[12px] text-muted">
                  Check ingredients and track daily calories
                </span>
              </span>
            </button>
          </div>
        </>
      )}

      {panel && (
        <div className="absolute inset-0 z-50 flex items-end bg-ink/50 p-[18px] pb-[84px]">
          <div className="w-full rounded-[24px] bg-white p-5">
            {panel === 'plan' && (
              <>
                <p className="text-[10px] font-bold text-muted">YOUR PLAN</p>
                <h2 className="mt-1 font-display text-[20px] font-bold text-ink">{goal.plan}</h2>
                <p className="mt-2 text-[13px] text-muted">
                  Daily target {target.toLocaleString()} kcal · {consumed.toLocaleString()} logged · {remaining} remaining.
                </p>
                <button
                  type="button"
                  onClick={() => setPanel(null)}
                  className="mt-5 w-full rounded-full bg-sage py-3 text-[13px] font-semibold text-white"
                >
                  Close
                </button>
              </>
            )}

            {panel === 'quiz' && (
              <>
                <p className="text-[10px] font-bold text-muted">FIND MY PERFECT PLAN</p>
                {quizStep === 0 ? (
                  <>
                    <h2 className="mt-1 font-display text-[20px] font-bold text-ink">What’s your main focus?</h2>
                    <div className="mt-4 flex flex-col gap-2">
                      {GOALS.map((item) => (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => {
                            setGoalId(item.id)
                            setQuizStep(1)
                          }}
                          className={`rounded-full px-4 py-3 text-left text-[13px] ${
                            item.id === goalId ? 'bg-sage text-white' : 'bg-pill text-ink'
                          }`}
                        >
                          {item.label}
                        </button>
                      ))}
                    </div>
                  </>
                ) : (
                  <>
                    <h2 className="mt-1 font-display text-[20px] font-bold text-ink">You’re on {goal.plan}</h2>
                    <p className="mt-2 text-[13px] text-muted">
                      We’ll keep meals, scans, and recovery tips aligned to this focus.
                    </p>
                    <button
                      type="button"
                      onClick={() => setPanel(null)}
                      className="mt-5 w-full rounded-full bg-sage py-3 text-[13px] font-semibold text-white"
                    >
                      Continue
                    </button>
                  </>
                )}
              </>
            )}

            {panel === 'coach' && (
              <>
                <p className="text-[10px] font-bold text-muted">AI NUTRITION COACH</p>
                <h2 className="mt-1 font-display text-[20px] font-bold text-ink">Ask about a food or swap</h2>
                <form
                  className="mt-4"
                  onSubmit={(event) => {
                    event.preventDefault()
                    const question = coachNote.trim()
                    if (!question) return
                    setCoachReply(
                      `For ${goal.plan}, keep ${question.toLowerCase()} inside your remaining ${remaining} kcal and pair it with protein.`,
                    )
                  }}
                >
                  <input
                    value={coachNote}
                    onChange={(event) => setCoachNote(event.target.value)}
                    placeholder="e.g. Greek yogurt at night"
                    className="w-full rounded-[14px] border border-border bg-oat px-3 py-3 text-[13px] text-ink outline-none"
                  />
                  <button
                    type="submit"
                    className="mt-3 w-full rounded-full bg-sage py-3 text-[13px] font-semibold text-white"
                  >
                    Ask coach
                  </button>
                </form>
                {coachReply && <p className="mt-3 text-[13px] text-muted">{coachReply}</p>}
                <button
                  type="button"
                  onClick={() => setPanel(null)}
                  className="mt-3 w-full text-[12px] font-semibold text-sage"
                >
                  Close
                </button>
              </>
            )}
          </div>
        </div>
      )}

      <BottomNav active={tab} onChange={handleTabChange} />
    </div>
  )
}