import { useState } from 'react'

export type GoalFocus = 'lose-weight' | 'gain-muscle' | 'eat-healthy'
export type NavTab = 'home' | 'scan' | 'guides'

interface LoseWeightPlanScreenProps {
  onSelectGoal: (goal: GoalFocus) => void
  onOpenScan: () => void
  onNavigateTab: (tab: NavTab) => void
}

interface TargetItem {
  id: string
  label: string
  completed: boolean
}

export default function LoseWeightPlanScreen({
  onSelectGoal,
  onOpenScan,
  onNavigateTab,
}: LoseWeightPlanScreenProps) {
  const [targets, setTargets] = useState<TargetItem[]>([
    { id: 'kcal', label: '🔥 1,650 kcal', completed: true },
    { id: 'protein', label: '🥩 95g Protein', completed: false },
    { id: 'steps', label: '🚶 8k Steps', completed: false },
  ])

  const toggleTarget = (id: string) => {
    setTargets((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item
      )
    )
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-oat text-ink">
      {/* Scrollable Main Content */}
      <div className="flex-1 overflow-y-auto px-[13px] pb-6 pt-[27px]">
        {/* Header */}
        <header className="text-center">
          <h1 className="font-display text-[22px] font-bold leading-[28px] text-ink">
            WayWell
          </h1>
          <p className="mt-0.5 font-sans text-[14px] font-normal leading-[17px] text-muted">
            Pick your focus for today
          </p>
        </header>

        {/* Goal Switcher Pills */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => onSelectGoal('lose-weight')}
            className="flex h-[51px] flex-1 items-center justify-center rounded-full bg-sage px-2 font-sans text-[12px] font-normal leading-[15px] text-white transition"
          >
            Lose Weight
          </button>
          <button
            type="button"
            onClick={() => onSelectGoal('gain-muscle')}
            className="flex h-[51px] flex-1 items-center justify-center rounded-full bg-[#ECEAE3] px-2 font-sans text-[12px] font-normal leading-[15px] text-ink transition hover:brightness-95"
          >
            Gain Muscle
          </button>
          <button
            type="button"
            onClick={() => onSelectGoal('eat-healthy')}
            className="flex h-[51px] flex-1 items-center justify-center rounded-full bg-[#ECEAE3] px-2 font-sans text-[12px] font-normal leading-[15px] text-ink transition hover:brightness-95"
          >
            Eat Healthy
          </button>
        </div>

        {/* + Scan Food to Log Calories CTA */}
        <div className="mt-6 px-[9px]">
          <button
            type="button"
            onClick={onOpenScan}
            className="flex h-[36px] w-full items-center justify-center rounded-[20px] bg-sage font-display text-[17px] font-bold leading-[21px] text-white shadow-sm transition hover:brightness-95"
          >
            + Scan Food to Log Calories
          </button>
        </div>

        {/* Weight Goal Summary Card */}
        <section className="mx-[9px] mt-4 rounded-[16px] border border-border bg-white px-4 py-6 text-center">
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.02em] leading-[13px] text-sage">
            WEIGHT GOAL: -0.5KG/WK
          </p>
          <p className="mt-3 font-sans text-[11px] font-medium leading-[13px] text-ink">
            ⚖️ 70.0 kg → 64.5 kg (-5.5 kg goal)
          </p>
          <p className="mt-2.5 font-sans text-[11px] font-normal leading-[13px] text-muted">
            🔥 1,120 / 1,650 kcal (-400 kcal deficit)
          </p>

          {/* Progress Bar (1,120 / 1,650 ≈ 68%) */}
          <div className="mx-auto mt-3.5 h-[8px] w-full max-w-[280px] overflow-hidden rounded-full bg-[#ECEAE3]">
            <div
              className="h-full rounded-full bg-sage transition-all duration-300"
              style={{ width: '68%' }}
            />
          </div>

          {/* Macro Breakdown */}
          <div className="mt-5 flex items-center justify-between px-1 font-sans text-[11px] font-medium leading-[13px] text-muted">
            <span>🥩 95g/120g Protein</span>
            <span>🌾 140g Carbs</span>
            <span>🥑 45g Fats</span>
          </div>
        </section>

        {/* Today's Weight-Loss Targets */}
        <section className="mx-[9px] mt-5">
          <h2 className="font-sans text-[11px] font-bold uppercase leading-[13px] text-muted">
            TODAY&apos;S WEIGHT-LOSS TARGETS:
          </h2>

          <div className="mt-3 flex items-center justify-between gap-2">
            {targets.map((target) => (
              <button
                key={target.id}
                type="button"
                onClick={() => toggleTarget(target.id)}
                className={`flex h-[47px] flex-1 items-center justify-center rounded-full px-2 font-sans text-[12px] font-medium leading-[15px] transition ${
                  target.completed
                    ? 'bg-sage-soft text-[#1E6B3B]'
                    : 'border border-border bg-white text-ink hover:bg-neutral-50'
                }`}
              >
                {target.completed ? `✓ ${target.label}` : target.label}
              </button>
            ))}
          </div>
        </section>

        {/* Logged Today */}
        <section className="mx-[9px] mt-5">
          <h2 className="font-sans text-[11px] font-bold uppercase leading-[13px] text-muted">
            LOGGED TODAY:
          </h2>

          <div className="mt-2.5 flex flex-col gap-3">
            <div className="flex h-[46px] items-center justify-between rounded-[12px] border border-border bg-white px-4">
              <span className="font-sans text-[13px] font-medium leading-[16px] text-ink">
                🥚 Greek Yogurt &amp; Berries
              </span>
              <span className="font-sans text-[13px] font-semibold leading-[16px] text-sage">
                340 kcal
              </span>
            </div>

            <div className="flex h-[46px] items-center justify-between rounded-[12px] border border-border bg-white px-4">
              <span className="font-sans text-[13px] font-medium leading-[16px] text-ink">
                🍗 Grilled Chicken Bowl
              </span>
              <span className="font-sans text-[13px] font-semibold leading-[16px] text-sage">
                780 kcal
              </span>
            </div>
          </div>

          {/* Dinner Tip */}
          <p className="mt-4 text-center font-sans text-[12px] font-medium leading-[16px] text-ink">
            💡 530 kcal left for dinner
            <br />
            Tip: Prioritize lean protein &amp; veggies.
          </p>
        </section>
      </div>

      {/* Bottom Navigation Bar */}
      <nav
        aria-label="Primary navigation"
        className="flex h-[65px] shrink-0 items-center justify-center border-t border-border bg-white px-6"
      >
        <div className="flex w-full max-w-[267px] items-center justify-between">
          <button
            type="button"
            onClick={() => onNavigateTab('home')}
            className="flex flex-1 flex-col items-center justify-center gap-0.5 text-sage"
          >
            <span className="text-[16px] leading-none">⌂</span>
            <span className="font-sans text-[12px] font-bold leading-[15px]">
              Home
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('scan')}
            className="flex flex-1 flex-col items-center justify-center gap-0.5 text-muted transition hover:text-ink"
          >
            <span className="text-[16px] leading-none">⊞</span>
            <span className="font-sans text-[12px] font-medium leading-[15px]">
              Scan
            </span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateTab('guides')}
            className="flex flex-1 flex-col items-center justify-center gap-0.5 text-muted transition hover:text-ink"
          >
            <span className="text-[14px] leading-none">☰</span>
            <span className="font-sans text-[12px] font-medium leading-[15px]">
              Guides
            </span>
          </button>
        </div>
      </nav>
    </div>
  )
}