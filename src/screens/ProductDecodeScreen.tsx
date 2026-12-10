import { useState } from 'react'
import BottomNav, { type NavTab } from '../components/BottomNav'

export interface DecodedIngredient {
  name: string
  dotColor: 'green' | 'amber'
  badge: string
  badgeTone: 'sage' | 'amber'
  effect: string
}

export interface DecodedProduct {
  id: string
  icon: string
  name: string
  macrosSummary: string
  scoreBadge: string
  calories: number
  ingredients: DecodedIngredient[]
}

export const SAMPLE_PRODUCTS: DecodedProduct[] = [
  {
    id: 'granola-bar',
    icon: '🥣',
    name: 'Honey Oat Granola Bar',
    macrosSummary: '190 kcal · 4g Protein · 12g Sugar',
    scoreBadge: '68/100 · Moderate',
    calories: 190,
    ingredients: [
      {
        name: 'Rolled Oats',
        dotColor: 'green',
        badge: 'Slow Energy',
        badgeTone: 'sage',
        effect:
          'Beta-glucan fiber slows digestion, keeps blood sugar steady, and boosts fullness.',
      },
      {
        name: 'Honey & Cane Sugar',
        dotColor: 'amber',
        badge: 'Glucose Spike',
        badgeTone: 'amber',
        effect:
          '12g added sugar absorbs quickly into the bloodstream, causing a fast spike and dip.',
      },
      {
        name: 'Canola Oil & Lecithin',
        dotColor: 'amber',
        badge: 'Calorie-Dense',
        badgeTone: 'amber',
        effect:
          'Adds 5g fat for texture and shelf life; calorie-dense with minimal nutrients.',
      },
    ],
  },
  {
    id: 'greek-yogurt',
    icon: '🥛',
    name: 'Plain Greek Yogurt Cup',
    macrosSummary: '130 kcal · 17g Protein · 4g Sugar',
    scoreBadge: '91/100 · Great',
    calories: 130,
    ingredients: [
      {
        name: 'Cultured Skim Milk',
        dotColor: 'green',
        badge: 'High Satiety',
        badgeTone: 'sage',
        effect:
          'Strained whey protein supports muscle repair and keeps appetite steady between meals.',
      },
      {
        name: 'Live Probiotic Cultures',
        dotColor: 'green',
        badge: 'Gut Support',
        badgeTone: 'sage',
        effect:
          'Helps maintain a balanced gut microbiome and supports smoother digestion.',
      },
    ],
  },
  {
    id: 'green-smoothie',
    icon: '🥤',
    name: 'Bottled Green Smoothie',
    macrosSummary: '160 kcal · 3g Protein · 22g Sugar',
    scoreBadge: '74/100 · Moderate',
    calories: 160,
    ingredients: [
      {
        name: 'Spinach & Kale Puree',
        dotColor: 'green',
        badge: 'Micronutrients',
        badgeTone: 'sage',
        effect:
          'Provides vitamin K, folate, and plant antioxidants with very low energy density.',
      },
      {
        name: 'Apple & Pineapple Juice',
        dotColor: 'amber',
        badge: 'Fast Carbs',
        badgeTone: 'amber',
        effect:
          'Liquid fruit sugars digest quickly; pairing with protein or fiber helps slow absorption.',
      },
    ],
  },
]

interface ProductDecodeScreenProps {
  product: DecodedProduct
  onBackToScan: () => void
  onLogToPlan: (product: DecodedProduct) => void
  onNavigateTab: (tab: NavTab) => void
}

export default function ProductDecodeScreen({
  product,
  onBackToScan,
  onLogToPlan,
  onNavigateTab,
}: ProductDecodeScreenProps) {
  const [logged, setLogged] = useState(false)

  function handleLogClick() {
    setLogged(true)
    onLogToPlan(product)
  }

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
            Scan barcode or search item
          </p>
        </header>

        {/* Back to Scan */}
        <button
          type="button"
          onClick={onBackToScan}
          className="mt-4 inline-flex items-center font-sans text-[11px] font-bold leading-[13px] text-muted transition hover:text-ink"
        >
          ← Back to Scan
        </button>

        {/* Product Summary Card */}
        <section className="mt-3 flex items-center justify-between gap-2 rounded-[16px] border border-border bg-white px-4 py-3.5">
          <div>
            <h2 className="font-sans text-[15px] font-bold leading-[18px] text-ink">
              {product.icon} {product.name}
            </h2>
            <p className="mt-1 font-sans text-[12px] font-normal leading-[15px] text-muted">
              {product.macrosSummary}
            </p>
          </div>

          <span className="shrink-0 rounded-full bg-[#FEF3C7] px-2.5 py-1 font-sans text-[11px] font-semibold leading-[13px] text-[#92400E]">
            {product.scoreBadge}
          </span>
        </section>

        {/* Ingredients & How They Act in Your Body */}
        <section className="mt-5">
          <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.02em] leading-[13px] text-muted">
            INGREDIENTS &amp; HOW THEY ACT IN YOUR BODY
          </h3>

          <div className="mt-3 flex flex-col gap-3">
            {product.ingredients.map((item) => (
              <div
                key={item.name}
                className="rounded-[14px] border border-border bg-white px-4 py-3.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-sans text-[13px] font-bold leading-[16px] text-ink">
                    {item.dotColor === 'green' ? '🟢' : '🟡'} {item.name}
                  </span>
                  <span
                    className={`font-sans text-[11px] font-semibold leading-[13px] ${
                      item.badgeTone === 'sage' ? 'text-sage' : 'text-[#D97706]'
                    }`}
                  >
                    {item.badge}
                  </span>
                </div>
                <p className="mt-2 font-sans text-[12px] font-normal leading-[15px] text-muted">
                  {item.effect}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* + Log to Today's Plan CTA */}
        <div className="mt-5">
          <button
            type="button"
            onClick={handleLogClick}
            className="flex h-[46px] w-full items-center justify-center rounded-full bg-sage font-sans text-[14px] font-semibold leading-[17px] text-white shadow-sm transition hover:brightness-95"
          >
            {logged ? '✓ Logged to Today’s Plan' : '+ Log to Today’s Plan'}
          </button>
        </div>
      </div>

      {/* Bottom Navigation */}
      <BottomNav active="scan" onChange={onNavigateTab} />
    </div>
  )
}