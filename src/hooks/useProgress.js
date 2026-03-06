import { useReducer, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'pitwall_progress'
const SCHEMA_VERSION = 3

const LEVELS = [
  { level: 0, name: 'Rookie Driver',    minXP: 0,    badge: '🏎️' },
  { level: 1, name: 'Race Engineer',    minXP: 200,  badge: '🔧' },
  { level: 2, name: 'Pit Crew Chief',   minXP: 600,  badge: '⚡' },
  { level: 3, name: 'Team Strategist',  minXP: 1200, badge: '📡' },
  { level: 4, name: 'Circuit Champion', minXP: 2500, badge: '🏆' },
  { level: 5, name: 'World Champion',   minXP: 5000, badge: '👑' },
]

const SESSION_IDS = ['maths_1', 'maths_2', 'english_1', 'english_2']

const INITIAL_STATE = {
  version: SCHEMA_VERSION,
  pilotName: '',
  totalXP: 0,
  currentWeek: 1,
  completedSessions: {},
  streak: 0,
  longestStreak: 0,
  lastSessionDate: null,
  sessionHistory: [],
  unlockedBadges: [],
  unlockedCarParts: [],
  // Phase 2 additions
  championshipPoints: 0,
  weeklyScores: {},   // { "1": { points: 25, grade: "P1", completedAt: ISO } }
  earnedBadges: [],   // string[] of badge IDs
  // Phase 3 additions
  skillCorrectCounts: {}, // { 'EMOTIONAL INFERENCE': 3, 'maths_total': 14, ... }
  pilotHelmet: '',        // emoji string e.g. '🔴'
  createdAt: new Date().toISOString(),
  lastUpdatedAt: new Date().toISOString(),
}

function getToday() {
  return new Date().toISOString().split('T')[0]
}

function getLevelForXP(xp) {
  let current = LEVELS[0]
  for (const lvl of LEVELS) {
    if (xp >= lvl.minXP) current = lvl
    else break
  }
  return current
}

function getNextLevel(xp) {
  for (const lvl of LEVELS) {
    if (xp < lvl.minXP) return lvl
  }
  return null
}

function calcStreak(state) {
  const today = getToday()
  const yesterday = new Date()
  yesterday.setDate(yesterday.getDate() - 1)
  const yesterdayStr = yesterday.toISOString().split('T')[0]

  if (state.lastSessionDate === today) {
    return state.streak
  } else if (state.lastSessionDate === yesterdayStr) {
    return state.streak + 1
  } else {
    return 1
  }
}

function calcChampionshipPoints(avgAccuracy) {
  if (avgAccuracy >= 1.0) return { points: 25, grade: 'P1' }
  if (avgAccuracy >= 0.9) return { points: 22, grade: 'P2' }
  if (avgAccuracy >= 0.8) return { points: 18, grade: 'P3' }
  if (avgAccuracy >= 0.7) return { points: 14, grade: 'P4' }
  if (avgAccuracy >= 0.6) return { points: 10, grade: 'P5' }
  return { points: 6, grade: 'P6' }
}

function progressReducer(state, action) {
  switch (action.type) {
    case 'SET_PILOT_NAME':
      return { ...state, pilotName: action.name, lastUpdatedAt: new Date().toISOString() }

    case 'SET_HELMET':
      return { ...state, pilotHelmet: action.emoji, lastUpdatedAt: new Date().toISOString() }

    case 'COMPLETE_SESSION': {
      const { sessionRecord } = action
      const sessionKey = `${sessionRecord.week}_${sessionRecord.sessionId}`
      const newXP = state.totalXP + sessionRecord.xpEarned
      const newStreak = calcStreak(state)
      const newHistory = [sessionRecord, ...state.sessionHistory].slice(0, 50)
      const newCompletedSessions = {
        ...state.completedSessions,
        [sessionKey]: sessionRecord,
      }

      // Check if all 4 sessions for the current week are now done
      const allDone = SESSION_IDS.every(id =>
        newCompletedSessions[`${state.currentWeek}_${id}`]
      )
      let newCurrentWeek = state.currentWeek
      let newChampionshipPoints = state.championshipPoints
      let newWeeklyScores = state.weeklyScores

      if (allDone && !state.weeklyScores[state.currentWeek]) {
        // Calculate avg accuracy across all 4 completed sessions
        const sessions = SESSION_IDS.map(id => newCompletedSessions[`${state.currentWeek}_${id}`])
        const avgAccuracy = sessions.reduce((sum, s) => sum + (s.accuracy ?? 0), 0) / sessions.length
        const { points, grade } = calcChampionshipPoints(avgAccuracy)
        newChampionshipPoints = state.championshipPoints + points
        newWeeklyScores = {
          ...state.weeklyScores,
          [state.currentWeek]: { points, grade, completedAt: new Date().toISOString() },
        }
        if (state.currentWeek < 8) {
          newCurrentWeek = state.currentWeek + 1
        }
      }

      // Accumulate skill correct counts
      const newSkillCounts = { ...state.skillCorrectCounts }
      for (const [tag, count] of Object.entries(sessionRecord.skillCounts ?? {})) {
        newSkillCounts[tag] = (newSkillCounts[tag] ?? 0) + count
      }
      if (sessionRecord.subject === 'maths') {
        newSkillCounts['maths_total'] = (newSkillCounts['maths_total'] ?? 0) + sessionRecord.correct
      }

      return {
        ...state,
        totalXP: newXP,
        completedSessions: newCompletedSessions,
        streak: newStreak,
        longestStreak: Math.max(state.longestStreak, newStreak),
        lastSessionDate: getToday(),
        sessionHistory: newHistory,
        currentWeek: newCurrentWeek,
        championshipPoints: newChampionshipPoints,
        weeklyScores: newWeeklyScores,
        skillCorrectCounts: newSkillCounts,
        lastUpdatedAt: new Date().toISOString(),
      }
    }

    case 'UNLOCK_BADGE': {
      const { badgeId } = action
      if (state.earnedBadges.includes(badgeId)) return state
      return {
        ...state,
        earnedBadges: [...state.earnedBadges, badgeId],
        lastUpdatedAt: new Date().toISOString(),
      }
    }

    case 'ADD_CHAMPIONSHIP_POINTS': {
      // Manual override (e.g. from SessionResults) — only if not already scored this week
      const { week, points, grade } = action
      if (state.weeklyScores[week]) return state
      return {
        ...state,
        championshipPoints: state.championshipPoints + points,
        weeklyScores: {
          ...state.weeklyScores,
          [week]: { points, grade, completedAt: new Date().toISOString() },
        },
        lastUpdatedAt: new Date().toISOString(),
      }
    }

    case 'RESET_PROGRESS':
      return { ...INITIAL_STATE, createdAt: new Date().toISOString(), lastUpdatedAt: new Date().toISOString() }

    default:
      return state
  }
}

function loadFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    if (!raw) return INITIAL_STATE
    const parsed = JSON.parse(raw)
    // Migrate any older version → current by merging missing fields
    if (parsed.version !== SCHEMA_VERSION) {
      return {
        ...INITIAL_STATE,
        ...parsed,
        version: SCHEMA_VERSION,
        championshipPoints: parsed.championshipPoints ?? 0,
        weeklyScores: parsed.weeklyScores ?? {},
        earnedBadges: parsed.earnedBadges ?? [],
        skillCorrectCounts: parsed.skillCorrectCounts ?? {},
        pilotHelmet: parsed.pilotHelmet ?? '',
      }
    }
    return parsed
  } catch {
    return INITIAL_STATE
  }
}

export function useProgress() {
  const [progress, dispatch] = useReducer(progressReducer, undefined, loadFromStorage)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress))
    } catch {
      // localStorage unavailable — silent fail
    }
  }, [progress])

  const setPilotName = useCallback((name) => {
    dispatch({ type: 'SET_PILOT_NAME', name })
  }, [])

  const completeSession = useCallback((sessionRecord) => {
    dispatch({ type: 'COMPLETE_SESSION', sessionRecord })
  }, [])

  const setHelmet = useCallback((emoji) => {
    dispatch({ type: 'SET_HELMET', emoji })
  }, [])

  const unlockBadge = useCallback((badgeId) => {
    dispatch({ type: 'UNLOCK_BADGE', badgeId })
  }, [])

  const addChampionshipPoints = useCallback((week, points, grade) => {
    dispatch({ type: 'ADD_CHAMPIONSHIP_POINTS', week, points, grade })
  }, [])

  const resetProgress = useCallback(() => {
    dispatch({ type: 'RESET_PROGRESS' })
  }, [])

  const currentLevel = getLevelForXP(progress.totalXP)
  const nextLevel = getNextLevel(progress.totalXP)
  const xpToNextLevel = nextLevel ? nextLevel.minXP - progress.totalXP : 0
  const levelProgress = nextLevel
    ? (progress.totalXP - currentLevel.minXP) / (nextLevel.minXP - currentLevel.minXP)
    : 1

  function isSessionComplete(week, sessionId) {
    return !!progress.completedSessions[`${week}_${sessionId}`]
  }

  return {
    progress,
    setPilotName,
    setHelmet,
    completeSession,
    unlockBadge,
    addChampionshipPoints,
    resetProgress,
    currentLevel,
    nextLevel,
    xpToNextLevel,
    levelProgress,
    isSessionComplete,
    LEVELS,
  }
}
