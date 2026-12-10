import { useState } from 'react'
import BottomNav, { type NavTab } from '../components/BottomNav'
import type { GoalFocus } from './LoseWeightPlanScreen'

interface GainMusclePlanScreenProps {
  onSelectGoal: (goal: GoalFocus) => void
  onOpenScan: () => void
  onNavigateTab: (tab: NavTab) => void
}

interface MuscleTargetItem {
  id: string
  label: string
  completed: boolean
}

export default function GainMusclePlanScreen({
  onSelectGoal,
  onOpenScan,
  onNavigateTab,
}: GainMusclePlanScreenProps) {
  const [targets, setTargets] = useState<MuscleTargetItem[]>([
    { id: 'kcal', label: '🔥 2,350 kcal', completed: true },
    { id: 'protein', label: '🥩 140g Protein', completed: false },
    { id: 'strength', label: '🏋️ 45m Strength', completed: false },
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
            className="flex h-[51px] flex-1 items-center justify-center rounded-full bg-sage px-2 font-sans text-[12px] font-normal leading-[15px] text-white transition"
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

        {/* Muscle Goal Summary Card */}
        <section className="mx-[9px] mt-4 rounded-[16px] border border-border bg-white px-4 py-6 text-center">
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.02em] leading-[13px] text-sage">
            MUSCLE GOAL: +0.25KG/WK
          </p>
          <p className="mt-3 font-sans text-[11px] font-medium leading-[13px] text-ink">
            💪 60.0 kg → 63.5 kg (+3.5 kg lean mass)
          </p>
          <p className="mt-2.5 font-sans text-[11px] font-normal leading-[13px] text-muted">
            🔥 1,850 / 2,350 kcal (+250 kcal surplus)
          </p>

          {/* Progress Bar (1,850 / 2,350 ≈ 79%) */}
          <div className="mx-auto mt-3.5 h-[8px] w-full max-w-[280px] overflow-hidden rounded-full bg-[#ECEAE3]">
            <div
              className="h-full rounded-full bg-sage transition-all duration-300"
              style={{ width: '79%' }}
            />
          </div>

          {/* Macro Breakdown */}
          <div className="mt-5 flex items-center justify-between px-1 font-sans text-[11px] font-medium leading-[13px] text-muted">
            <span>🥩 125g/140g Protein</span>
            <span>🌾 260g Carbs</span>
            <span>🥑 65g Fats</span>
          </div>
        </section>

        {/* Today's Muscle Targets */}
        <section className="mx-[9px] mt-5">
          <h2 className="font-sans text-[11px] font-bold uppercase leading-[13px] text-muted">
            TODAY&apos;S MUSCLE TARGETS:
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
                🥞 Protein Oats &amp; Banana
              </span>
              <span className="font-sans text-[13px] font-semibold leading-[16px] text-sage">
                540 kcal
              </span>
            </div>

            <div className="flex h-[46px] items-center justify-between rounded-[12px] border border-border bg-white px-4">
              <span className="font-sans text-[13px] font-medium leading-[16px] text-ink">
                🥩 Steak, Rice &amp; Avocado
              </span>
              <span className="font-sans text-[13px] font-semibold leading-[16px] text-sage">
                890 kcal
              </span>
            </div>
          </div>

          {/* Post-Workout Tip */}
          <p className="mt-4 text-center font-sans text-[12px] font-medium leading-[16px] text-ink">
            💡 500 kcal &amp; 15g protein left
            <br />
            Tip: add a post-workout shake or Greek yogurt bowl.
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