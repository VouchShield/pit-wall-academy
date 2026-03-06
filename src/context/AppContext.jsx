import { createContext, useContext, useState, useCallback } from 'react'
import { useProgress } from '../hooks/useProgress'
import { useSession } from '../hooks/useSession'

const AppContext = createContext(null)

export function AppProvider({ children }) {
  const [currentScreen, setCurrentScreen] = useState('splash')
  const [sessionConfig, setSessionConfig] = useState(null) // { week, sessionId }
  const progress = useProgress()
  const sessionHook = useSession()

  const navigateTo = useCallback((screen) => {
    setCurrentScreen(screen)
  }, [])

  const launchSession = useCallback((week, sessionId) => {
    setSessionConfig({ week, sessionId })
    navigateTo('briefing')
  }, [navigateTo])

  return (
    <AppContext.Provider value={{
      currentScreen,
      navigateTo,
      sessionConfig,
      launchSession,
      ...progress,
      ...sessionHook,
    }}>
      {children}
    </AppContext.Provider>
  )
}

export function useApp() {
  const ctx = useContext(AppContext)
  if (!ctx) throw new Error('useApp must be used within AppProvider')
  return ctx
}
