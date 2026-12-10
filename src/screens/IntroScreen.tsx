import { useEffect } from 'react'

type IntroScreenProps = {
  onComplete: () => void
}

export default function IntroScreen({ onComplete }: IntroScreenProps) {
  useEffect(() => {
    const timer = window.setTimeout(onComplete, 1200)
    return () => window.clearTimeout(timer)
  }, [onComplete])

  return (
    <button
      type="button"
      onClick={onComplete}
      className="flex h-full w-full cursor-pointer items-center justify-center bg-oat"
      aria-label="Continue to WayWell home"
    >
      <h1 className="font-display text-[64px] font-bold leading-none text-ink">WayWell</h1>
    </button>
  )
}
