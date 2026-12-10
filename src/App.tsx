import { useCallback, useState } from 'react'
import EatHealthyPlanScreen from './screens/EatHealthyPlanScreen'
import GainMusclePlanScreen from './screens/GainMusclePlanScreen'
import GuidesScreen from './screens/GuidesScreen'
import HomeScreen from './screens/HomeScreen'
import IntroScreen from './screens/IntroScreen'
import LoseWeightPlanScreen, {
  type GoalFocus,
  type NavTab,
} from './screens/LoseWeightPlanScreen'
import PlanQuizScreen, { type QuizGoalId } from './screens/PlanQuizScreen'
import ProductDecodeScreen, {
  SAMPLE_PRODUCTS,
  type DecodedProduct,
} from './screens/ProductDecodeScreen'

type Screen =
  | 'intro'
  | 'home'
  | 'lose-weight'
  | 'gain-muscle'
  | 'eat-healthy'
  | 'plan-quiz'
  | 'product-decode'
  | 'guides'

export default function App() {
  const [screen, setScreen] = useState<Screen>('intro')
  const [homeTab, setHomeTab] = useState<NavTab>('home')
  const [decodedProduct, setDecodedProduct] = useState<DecodedProduct>(
    SAMPLE_PRODUCTS[0],
  )

  const goHome = useCallback(() => {
    setHomeTab('home')
    setScreen('home')
  }, [])

  const openScanner = useCallback(() => {
    setHomeTab('scan')
    setScreen('home')
  }, [])

  const handleSelectGoal = useCallback((goal: GoalFocus) => {
    if (goal === 'lose-weight') {
      setScreen('lose-weight')
    } else if (goal === 'gain-muscle') {
      setScreen('gain-muscle')
    } else if (goal === 'eat-healthy') {
      setScreen('eat-healthy')
    }
  }, [])

  const handleNavigateTab = useCallback(
    (tab: NavTab) => {
      if (tab === 'home') {
        goHome()
      } else if (tab === 'scan') {
        openScanner()
      } else if (tab === 'guides') {
        setScreen('guides')
      }
    },
    [goHome, openScanner],
  )

  const handleQuizComplete = useCallback((goal: QuizGoalId) => {
    if (goal === 'lose-weight') {
      setScreen('lose-weight')
    } else if (goal === 'gain-muscle') {
      setScreen('gain-muscle')
    } else {
      setScreen('eat-healthy')
    }
  }, [])

  const handleDecodeProduct = useCallback((product: DecodedProduct) => {
    setDecodedProduct(product)
    setScreen('product-decode')
  }, [])

  return (
    <div className="flex min-h-dvh items-center justify-center">
      <div className="relative h-dvh w-full overflow-hidden bg-oat text-ink sm:h-[852px] sm:w-[393px] sm:rounded-[36px] sm:shadow-[0_32px_80px_rgba(0,0,0,0.45)]">
        {screen === 'intro' && <IntroScreen onComplete={goHome} />}

        {screen === 'home' && (
          <div className="relative h-full w-full animate-[waywellFade_300ms_ease-in-out]">
            <HomeScreen
              initialTab={homeTab}
              onOpenLoseWeight={() => setScreen('lose-weight')}
              onOpenGainMuscle={() => setScreen('gain-muscle')}
              onOpenEatHealthy={() => setScreen('eat-healthy')}
              onOpenPlanQuiz={() => setScreen('plan-quiz')}
              onOpenGuides={() => setScreen('guides')}
              onDecodeProduct={handleDecodeProduct}
            />
          </div>
        )}

        {screen === 'lose-weight' && (
          <div className="h-full w-full animate-[waywellFade_300ms_ease-in-out]">
            <LoseWeightPlanScreen
              onSelectGoal={handleSelectGoal}
              onOpenScan={openScanner}
              onNavigateTab={handleNavigateTab}
            />
          </div>
        )}

        {screen === 'gain-muscle' && (
          <div className="h-full w-full animate-[waywellFade_300ms_ease-in-out]">
            <GainMusclePlanScreen
              onSelectGoal={handleSelectGoal}
              onOpenScan={openScanner}
              onNavigateTab={handleNavigateTab}
            />
          </div>
        )}

        {screen === 'eat-healthy' && (
          <div className="h-full w-full animate-[waywellFade_300ms_ease-in-out]">
            <EatHealthyPlanScreen
              onSelectGoal={handleSelectGoal}
              onOpenScan={openScanner}
              onNavigateTab={handleNavigateTab}
            />
          </div>
        )}

        {screen === 'plan-quiz' && (
          <div className="h-full w-full animate-[waywellFade_300ms_ease-in-out]">
            <PlanQuizScreen
              onContinueToActivity={handleQuizComplete}
              onNavigateTab={handleNavigateTab}
            />
          </div>
        )}

        {screen === 'product-decode' && (
          <div className="h-full w-full animate-[waywellFade_300ms_ease-in-out]">
            <ProductDecodeScreen
              product={decodedProduct}
              onBackToScan={openScanner}
              onLogToPlan={goHome}
              onNavigateTab={handleNavigateTab}
            />
          </div>
        )}

        {screen === 'guides' && (
          <div className="h-full w-full animate-[waywellFade_300ms_ease-in-out]">
            <GuidesScreen
              onOpenScan={openScanner}
              onNavigateTab={handleNavigateTab}
            />
          </div>
        )}
      </div>
    </div>
  )
}