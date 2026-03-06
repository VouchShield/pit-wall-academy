import { AnimatePresence, motion } from 'framer-motion'
import { useApp } from './context/AppContext'
import SplashScreen from './components/splash/SplashScreen'
import PitWallDashboard from './components/dashboard/PitWallDashboard'
import PreSessionBriefing from './components/session/PreSessionBriefing'
import QuestionScreen from './components/session/QuestionScreen'
import ResultCorrect from './components/session/ResultCorrect'
import ResultIncorrect from './components/session/ResultIncorrect'
import ExplanationScreen from './components/session/ExplanationScreen'
import SessionResults from './components/session/SessionResults'
import Garage from './components/garage/Garage'
import TrophyCabinet from './components/trophy/TrophyCabinet'
import Settings from './components/settings/Settings'
import Stats from './components/stats/Stats'
import PortraitBlocker from './components/ui/PortraitBlocker'
import Onboarding from './components/ui/Onboarding'

const SCREEN_COMPONENTS = {
  splash: SplashScreen,
  dashboard: PitWallDashboard,
  briefing: PreSessionBriefing,
  question: QuestionScreen,
  result_correct: ResultCorrect,
  result_incorrect: ResultIncorrect,
  explanation: ExplanationScreen,
  session_results: SessionResults,
  garage: Garage,
  trophy: TrophyCabinet,
  settings: Settings,
  stats: Stats,
}

const pageVariants = {
  initial: { opacity: 0, x: 40 },
  animate: { opacity: 1, x: 0 },
  exit:    { opacity: 0, x: -40 },
}

const pageTransition = {
  duration: 0.25,
  ease: [0.16, 1, 0.3, 1],
}

export default function App() {
  const { currentScreen, progress } = useApp()
  const ScreenComponent = SCREEN_COMPONENTS[currentScreen] ?? PitWallDashboard

  return (
    <>
      <PortraitBlocker />
      {!progress.pilotName && <Onboarding />}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentScreen}
          className="screen"
          variants={pageVariants}
          initial="initial"
          animate="animate"
          exit="exit"
          transition={pageTransition}
        >
          <ScreenComponent />
        </motion.div>
      </AnimatePresence>
    </>
  )
}
