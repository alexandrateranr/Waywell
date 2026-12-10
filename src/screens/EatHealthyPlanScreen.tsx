import { useState } from 'react'
import BottomNav, { type NavTab } from '../components/BottomNav'
import type { GoalFocus } from './LoseWeightPlanScreen'

interface EatHealthyPlanScreenProps {
  onSelectGoal: (goal: GoalFocus) => void
  onOpenScan: () => void
  onNavigateTab: (tab: NavTab) => void
}

interface WellnessTargetItem {
  id: string
  label: string
  completed: boolean
}

export default function EatHealthyPlanScreen({
  onSelectGoal,
  onOpenScan,
  onNavigateTab,
}: EatHealthyPlanScreenProps) {
  const [targets, setTargets] = useState<WellnessTargetItem[]>([
    { id: 'whole-meals', label: '🥗 3 Whole Meals', completed: true },
    { id: 'water', label: '💧 2.5L Water', completed: false },
    { id: 'ultra-processed', label: '🚫 Ultra-Processed', completed: false },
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
            className="flex h-[51px] flex-1 items-center justify-center rounded-full bg-[#ECEAE3] px-2 font-sans text-[12px] font-normal leading-[15px] text-black transition hover:brightness-95"
          >
            Lose Weight
          </button>
          <button
            type="button"
            onClick={() => onSelectGoal('gain-muscle')}
            className="flex h-[51px] flex-1 items-center justify-center rounded-full bg-[#ECEAE3] px-2 font-sans text-[12px] font-normal leading-[15px] text-black transition hover:brightness-95"
          >
            Gain Muscle
          </button>
          <button
            type="button"
            onClick={() => onSelectGoal('eat-healthy')}
            className="flex h-[51px] flex-1 items-center justify-center rounded-full bg-sage px-2 font-sans text-[12px] font-normal leading-[15px] text-white transition"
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

        {/* Wellness Focus Summary Card */}
        <section className="mx-[9px] mt-4 rounded-[16px] border border-border bg-white px-4 py-6 text-center">
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.02em] leading-[13px] text-sage">
            WELLNESS FOCUS · WHOLE FOODS
          </p>
          <p className="mt-3 font-sans text-[11px] font-medium leading-[13px] text-ink">
            🥗 85% Whole &amp; Minimally Processed Foods
          </p>
          <p className="mt-2.5 font-sans text-[11px] font-normal leading-[13px] text-muted">
            ✨ 6 of 7 Clean Meals Logged This Week
          </p>

          {/* Progress Bar (267 / 280 ≈ 95%) */}
          <div className="mx-auto mt-3.5 h-[8px] w-full max-w-[280px] overflow-hidden rounded-full bg-[#ECEAE3]">
            <div
              className="h-full rounded-full bg-sage transition-all duration-300"
              style={{ width: '95%' }}
            />
          </div>

          {/* Wellness Metrics Breakdown */}
          <div className="mt-5 flex items-center justify-between px-1 font-sans text-[11px] font-medium leading-[13px] text-muted">
            <span>🥦 28g/30g Fiber</span>
            <span>💧 2.2L Water</span>
            <span>🍬 &lt;20g Added Sugar</span>
          </div>
        </section>

        {/* Today's Wellness Targets */}
        <section className="mx-[9px] mt-5">
          <h2 className="font-sans text-[11px] font-bold uppercase leading-[13px] text-muted">
            TODAY&apos;S WELLNESS TARGETS:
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
              <span className="font-sans text-[13px] font-bold leading-[16px] text-ink">
                🥑 Sourdough, Eggs &amp; Greens
              </span>
              <span className="font-mono text-[10px] font-semibold leading-[13px] text-sage">
                Clean Label
              </span>
            </div>

            <div className="flex h-[46px] items-center justify-between rounded-[12px] border border-border bg-white px-4">
              <span className="font-sans text-[13px] font-bold leading-[16px] text-ink">
                🐟 Salmon Quinoa Bowl
              </span>
              <span className="font-mono text-[10px] font-semibold leading-[13px] text-sage">
                Whole Food
              </span>
            </div>
          </div>

          {/* Fiber & Craving Tip */}
          <p className="mt-4 text-center font-sans text-[12px] font-medium leading-[16px] text-ink">
            💡 Great fiber intake today
            <br />
            Tip: Swap afternoon sweet cravings for berries &amp; dark chocolate.
          </p>
        </section>
      </div>

      {/* Bottom Navigation Bar */}
      <BottomNav
        active="home"
        onChange={(tab) => onNavigateTab(tab)}
      />
    </div>
  )
}