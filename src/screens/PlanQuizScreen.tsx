import { useState } from 'react'
import BottomNav, { type NavTab } from '../components/BottomNav'

export type QuizGoalId = 'lose-weight' | 'gain-muscle' | 'eat-healthy'

interface PlanQuizScreenProps {
  initialGoal?: QuizGoalId
  onContinueToActivity?: (goal: QuizGoalId) => void
  onOpenPlusMenu?: () => void
  onNavigateTab?: (tab: NavTab) => void
}

interface GoalOption {
  id: QuizGoalId
  icon: string
  title: string
  subtitle: string
}

const GOAL_OPTIONS: GoalOption[] = [
  {
    id: 'lose-weight',
    icon: '⚖️',
    title: 'Lose Weight',
    subtitle: 'Calorie deficit, high fullness & steady weekly pace',
  },
  {
    id: 'gain-muscle',
    icon: '💪',
    title: 'Gain Muscle',
    subtitle: 'Higher protein, training fuel & lean recovery',
  },
  {
    id: 'eat-healthy',
    icon: '🥗',
    title: 'Eat Healthy',
    subtitle: 'Whole foods, clean labels & balanced energy',
  },
]

export default function PlanQuizScreen({
  initialGoal = 'lose-weight',
  onContinueToActivity,
  onOpenPlusMenu,
  onNavigateTab,
}: PlanQuizScreenProps) {
  const [selectedGoal, setSelectedGoal] = useState<QuizGoalId>(initialGoal)
  const [step, setStep] = useState<1 | 2 | 3>(1)
  const [activityLevel, setActivityLevel] = useState<'moderate' | 'active' | 'athlete'>('active')
  const [dietaryStyle, setDietaryStyle] = useState<'balanced' | 'high-protein' | 'whole-foods'>('balanced')

  const activeGoalOption =
    GOAL_OPTIONS.find((item) => item.id === selectedGoal) ?? GOAL_OPTIONS[0]

  function handlePrimaryAction() {
    if (step === 1) {
      setStep(2)
      return
    }
    if (step === 2) {
      setStep(3)
      return
    }
    onContinueToActivity?.(selectedGoal)
  }

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-oat text-ink">
      {/* Main Content */}
      <div className="flex-1 overflow-y-auto px-[22px] pb-[96px] pt-[27px]">
        {/* Header */}
        <header className="text-center">
          <h1 className="font-display text-[22px] font-bold leading-[28px] text-ink">
            WayWell
          </h1>
          <p className="mt-0.5 font-sans text-[14px] font-normal leading-[17px] text-muted">
            Pick your focus for today
          </p>
        </header>

        {/* Step Indicator & Prompt */}
        <div className="mt-6 text-center">
          <p className="font-sans text-[11px] font-bold uppercase tracking-[0.02em] leading-[13px] text-sage">
            STEP {step} OF 3
          </p>

          {step === 1 && (
            <>
              <h2 className="mt-1.5 font-display text-[18px] font-bold leading-[23px] text-ink">
                What is your main goal right now?
              </h2>
              <p className="mt-1.5 font-sans text-[13px] font-normal leading-[16px] text-muted">
                We&apos;ll build your daily targets and food guide around it.
              </p>
            </>
          )}

          {step === 2 && (
            <>
              <h2 className="mt-1.5 font-display text-[18px] font-bold leading-[23px] text-ink">
                What is your weekly activity level?
              </h2>
              <p className="mt-1.5 font-sans text-[13px] font-normal leading-[16px] text-muted">
                Calibrates your daily burn and {activeGoalOption.title.toLowerCase()} target.
              </p>
            </>
          )}

          {step === 3 && (
            <>
              <h2 className="mt-1.5 font-display text-[18px] font-bold leading-[23px] text-ink">
                How do you prefer to eat day to day?
              </h2>
              <p className="mt-1.5 font-sans text-[13px] font-normal leading-[16px] text-muted">
                Tailors meal swaps and ingredient tips for {activeGoalOption.title.toLowerCase()}.
              </p>
            </>
          )}
        </div>

        {/* Step 1: Goal Cards */}
        {step === 1 && (
          <div className="mt-5 flex flex-col gap-[19px]">
            {GOAL_OPTIONS.map((option) => {
              const isSelected = selectedGoal === option.id
              return (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setSelectedGoal(option.id)}
                  className={`flex h-[68px] w-full flex-col justify-center rounded-[16px] px-4 text-left transition ${
                    isSelected
                      ? 'border-[1.5px] border-sage bg-sage-soft'
                      : 'border border-border bg-white hover:bg-neutral-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] leading-none">{option.icon}</span>
                    <span className="font-sans text-[14px] font-bold leading-[17px] text-ink">
                      {option.title}
                    </span>
                  </div>
                  <p className="mt-1.5 pl-6 font-sans text-[12px] font-normal leading-[15px] text-sage">
                    {option.subtitle}
                  </p>
                </button>
              )
            })}
          </div>
        )}

        {/* Step 2: Activity Level Options */}
        {step === 2 && (
          <div className="mt-5 flex flex-col gap-[19px]">
            {[
              {
                id: 'moderate' as const,
                icon: '🚶',
                title: 'Lightly Active (1–2x / wk)',
                subtitle: 'Daily walks and occasional light sessions',
              },
              {
                id: 'active' as const,
                icon: '🏋️',
                title: 'Moderately Active (3–4x / wk)',
                subtitle: 'Regular workouts, strength or cardio routines',
              },
              {
                id: 'athlete' as const,
                icon: '⚡',
                title: 'Very Active (5+ sessions / wk)',
                subtitle: 'High training volume, steps or endurance work',
              },
            ].map((item) => {
              const isSelected = activityLevel === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActivityLevel(item.id)}
                  className={`flex h-[68px] w-full flex-col justify-center rounded-[16px] px-4 text-left transition ${
                    isSelected
                      ? 'border-[1.5px] border-sage bg-sage-soft'
                      : 'border border-border bg-white hover:bg-neutral-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] leading-none">{item.icon}</span>
                    <span className="font-sans text-[14px] font-bold leading-[17px] text-ink">
                      {item.title}
                    </span>
                  </div>
                  <p className="mt-1.5 pl-6 font-sans text-[12px] font-normal leading-[15px] text-sage">
                    {item.subtitle}
                  </p>
                </button>
              )
            })}
          </div>
        )}

        {/* Step 3: Dietary Style Options */}
        {step === 3 && (
          <div className="mt-5 flex flex-col gap-[19px]">
            {[
              {
                id: 'balanced' as const,
                icon: '🍽️',
                title: 'Flexible & Balanced',
                subtitle: 'Everyday meals with smart portion & macro balance',
              },
              {
                id: 'high-protein' as const,
                icon: '🥩',
                title: 'Protein-Forward',
                subtitle: 'Prioritizes fullness, recovery & lean protein sources',
              },
              {
                id: 'whole-foods' as const,
                icon: '🌿',
                title: 'Clean & Minimal Ingredients',
                subtitle: 'Focuses on simple labels and whole food swaps',
              },
            ].map((item) => {
              const isSelected = dietaryStyle === item.id
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setDietaryStyle(item.id)}
                  className={`flex h-[68px] w-full flex-col justify-center rounded-[16px] px-4 text-left transition ${
                    isSelected
                      ? 'border-[1.5px] border-sage bg-sage-soft'
                      : 'border border-border bg-white hover:bg-neutral-50'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <span className="text-[14px] leading-none">{item.icon}</span>
                    <span className="font-sans text-[14px] font-bold leading-[17px] text-ink">
                      {item.title}
                    </span>
                  </div>
                  <p className="mt-1.5 pl-6 font-sans text-[12px] font-normal leading-[15px] text-sage">
                    {item.subtitle}
                  </p>
                </button>
              )
            })}
          </div>
        )}

        {/* Primary Action Pill Button */}
        <div className="mt-6 flex flex-col items-center gap-2">
          <button
            type="button"
            onClick={handlePrimaryAction}
            className="flex h-[45px] min-w-[243px] items-center justify-center rounded-full bg-sage px-6 font-sans text-[14px] font-semibold leading-[17px] text-white shadow-sm transition hover:brightness-95"
          >
            {step === 1 && 'Continue to Activity Level →'}
            {step === 2 && 'Continue to Food Style →'}
            {step === 3 && `Apply ${activeGoalOption.title} Plan →`}
          </button>

          {step > 1 && (
            <button
              type="button"
              onClick={() => setStep((prev) => (prev === 3 ? 2 : 1))}
              className="font-sans text-[12px] font-medium text-muted hover:text-ink"
            >
              ← Back to previous step
            </button>
          )}
        </div>
      </div>

      {/* Floating "+" Button */}
      <button
        type="button"
        onClick={() => onOpenPlusMenu?.()}
        aria-label="Open plus menu"
        className="absolute bottom-[74px] right-[11px] z-30 flex h-[43px] w-[46px] items-center justify-center rounded-full bg-sage-soft text-[25px] font-light leading-none text-black transition hover:brightness-95"
      >
        +
      </button>

      {/* Shared Bottom Navigation */}
      <BottomNav
        active="home"
        onChange={(tab) => onNavigateTab?.(tab)}
      />
    </div>
  )
}