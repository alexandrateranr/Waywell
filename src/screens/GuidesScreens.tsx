import { useState } from 'react'
import BottomNav, { type NavTab } from '../components/BottomNav'

interface GuidesScreenProps {
  onOpenScan: () => void
  onNavigateTab: (tab: NavTab) => void
}

interface GuideCardItem {
  id: string
  icon: string
  title: string
  subtitle: string
  takeaway: string
}

const QUICK_GUIDES: GuideCardItem[] = [
  {
    id: 'fullness-swaps',
    icon: '🥗',
    title: 'High-Fullness Swaps for Fat Loss',
    subtitle: 'Easy lower-calorie swaps that keep you full longer',
    takeaway:
      'Swap regular mayo for Greek yogurt, sugary cereal for rolled oats + berries, and chips for air-popped popcorn to cut ~200 kcal while boosting fiber and protein.',
  },
  {
    id: 'protein-snacks',
    icon: '💪',
    title: '25g+ Protein Snack Cheat Sheet',
    subtitle: 'Quick grab-and-go options without excess sugar',
    takeaway:
      '1 cup plain Greek yogurt + chia seeds (24g), cottage cheese + pineapple (26g), or 2 hard-boiled eggs + edamame (25g) keep muscle recovery steady.',
  },
  {
    id: 'seed-oils',
    icon: '🛢️',
    title: 'Seed Oils & Additives Explained',
    subtitle: 'What common emulsifiers and oils actually do',
    takeaway:
      'Refined oils and emulsifiers add shelf stability and calorie density without satiety—prioritize olive oil, avocado, nuts, and short ingredient lists.',
  },
]

export default function GuidesScreen({
  onOpenScan,
  onNavigateTab,
}: GuidesScreenProps) {
  const [featuredOpen, setFeaturedOpen] = useState(false)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  return (
    <div className="relative flex h-full w-full flex-col justify-between bg-oat text-ink">
      {/* Scrollable Content */}
      <div className="flex-1 overflow-y-auto px-[22px] pb-24 pt-[27px]">
        {/* Header */}
        <header className="text-center">
          <h1 className="font-display text-[22px] font-bold leading-[28px] text-ink">
            WayWell
          </h1>
          <p className="mt-0.5 font-sans text-[14px] font-normal leading-[17px] text-muted">
            Simple nutrition guides &amp; smart swaps
          </p>
        </header>

        {/* Featured Guide Card */}
        <section className="mt-6 rounded-[20px] bg-sage p-5 text-white">
          <div className="flex items-center justify-between gap-2">
            <span className="font-sans text-[10px] font-bold uppercase tracking-[0.04em] leading-[12px] text-[#A7F3D0]/70">
              FEATURED · 3 MIN READ
            </span>
            <span className="rounded-full bg-[#FEF3C7] px-2.5 py-[3px] font-sans text-[11px] font-medium leading-[15px] text-[#92400E]">
              SCANNER TIP
            </span>
          </div>

          <h2 className="mt-4 font-display text-[17px] font-bold leading-[21px] text-white">
            How to spot Hidden Sugars on Any Label
          </h2>

          <p className="mt-2 font-sans text-[12px] font-normal leading-[16px] text-sage-mist">
            The 5 sneaky ingredient names to watch for when scanning packaged snacks.
          </p>

          {featuredOpen && (
            <div className="mt-3 rounded-[12px] bg-white/10 p-3 font-sans text-[12px] leading-[16px] text-sage-mist">
              Watch for <strong>cane juice</strong>, <strong>maltodextrin</strong>,{' '}
              <strong>brown rice syrup</strong>, <strong>dextrose</strong>, and{' '}
              <strong>agave nectar</strong>—especially when 2 or more appear in the first 5 ingredients.
            </div>
          )}

          <button
            type="button"
            onClick={() => setFeaturedOpen((prev) => !prev)}
            className="mt-4 inline-flex items-center font-sans text-[12px] font-semibold leading-[15px] text-white transition hover:opacity-85"
          >
            {featuredOpen ? 'Hide Guide ↑' : 'Read Guide →'}
          </button>
        </section>

        {/* Quick Guides by Goal */}
        <section className="mt-6">
          <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.02em] leading-[13px] text-muted">
            QUICK GUIDES BY GOAL
          </h3>

          <div className="mt-3 flex flex-col gap-3">
            {QUICK_GUIDES.map((guide) => {
              const isOpen = expandedId === guide.id
              return (
                <button
                  key={guide.id}
                  type="button"
                  onClick={() => setExpandedId(isOpen ? null : guide.id)}
                  className="w-full rounded-[16px] border border-border bg-white px-4 py-4 text-left transition hover:bg-neutral-50"
                >
                  <p className="font-sans text-[14px] font-bold leading-[17px] text-ink">
                    {guide.icon} {guide.title}
                  </p>
                  <p className="mt-1.5 font-sans text-[12px] font-medium leading-[15px] text-muted">
                    {guide.subtitle}
                  </p>
                  {isOpen && (
                    <p className="mt-2.5 border-t border-border pt-2.5 font-sans text-[12px] font-normal leading-[16px] text-ink">
                      {guide.takeaway}
                    </p>
                  )}
                </button>
              )
            })}
          </div>
        </section>

        {/* Bottom Scanner CTA Banner */}
        <button
          type="button"
          onClick={onOpenScan}
          className="mt-5 flex h-[50px] w-full items-center justify-between rounded-[14px] bg-sage-soft/75 px-4 transition hover:bg-sage-soft"
        >
          <span className="font-sans text-[13px] font-semibold leading-[16px] text-ink">
            🔍 Test these rules on a snack
          </span>
          <span className="font-sans text-[13px] font-semibold leading-[16px] text-black">
            Scan →
          </span>
        </button>
      </div>

      {/* Bottom Navigation */}
      <BottomNav active="guides" onChange={onNavigateTab} />
    </div>
  )
}