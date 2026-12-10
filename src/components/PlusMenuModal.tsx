import { X } from 'lucide-react'

export type PlusMenuAction = 'quiz' | 'coach' | 'scan'

interface PlusMenuModalProps {
  open: boolean
  onClose: () => void
  onSelect: (action: PlusMenuAction) => void
}

export default function PlusMenuModal({
  open,
  onClose,
  onSelect,
}: PlusMenuModalProps) {
  if (!open) return null

  return (
    <div
      className="absolute inset-0 z-40 flex flex-col justify-end bg-[#1C2420]/50"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Quick actions menu"
    >
      {/* White action sheet */}
      <div
        className="mx-[11px] mb-[104px] rounded-[24px] bg-white px-5 py-4 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex flex-col gap-3.5">
          {/* Option 1: Find My Perfect Plan */}
          <button
            type="button"
            onClick={() => {
              onClose()
              onSelect('quiz')
            }}
            className="flex items-start gap-3.5 text-left transition hover:opacity-80"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage-soft font-display text-[15px] font-bold text-sage">
              ✦
            </span>
            <div>
              <p className="font-sans text-[14px] font-bold leading-[17px] text-ink">
                Find My Perfect Plan
              </p>
              <p className="mt-0.5 font-sans text-[12px] font-normal leading-[15px] text-muted">
                Take a quick quiz to see what plan best fits you
              </p>
            </div>
          </button>

          {/* Option 2: AI Nutrition & Ingredient Coach */}
          <button
            type="button"
            onClick={() => {
              onClose()
              onSelect('coach')
            }}
            className="flex items-start gap-3.5 text-left transition hover:opacity-80"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage-soft font-sans text-[12px] font-bold text-sage">
              AI
            </span>
            <div>
              <p className="font-sans text-[14px] font-bold leading-[17px] text-ink">
                AI Nutrition &amp; Ingredient Coach
              </p>
              <p className="mt-0.5 font-sans text-[12px] font-normal leading-[15px] text-muted">
                Ask how ingredients, macros, or swaps fit your goal
              </p>
            </div>
          </button>

          {/* Option 3: Scan Barcode or Log Meal */}
          <button
            type="button"
            onClick={() => {
              onClose()
              onSelect('scan')
            }}
            className="flex items-start gap-3.5 text-left transition hover:opacity-80"
          >
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-sage-soft font-display text-[15px] font-bold text-sage">
              ⊞
            </span>
            <div>
              <p className="font-sans text-[14px] font-bold leading-[17px] text-ink">
                Scan Barcode or Log Meal
              </p>
              <p className="mt-0.5 font-sans text-[12px] font-normal leading-[15px] text-muted">
                Check ingredients and track daily calories
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Floating close (X) button aligned above bottom nav */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[74px] flex justify-end pr-[11px]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close menu"
          className="pointer-events-auto flex h-[43px] w-[46px] items-center justify-center rounded-full bg-sage-soft text-ink shadow-sm transition hover:brightness-95"
        >
          <X className="h-[18px] w-[18px]" strokeWidth={1.75} />
        </button>
      </div>
    </div>
  )
}