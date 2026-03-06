import { useReducer, useCallback } from 'react'

/*
  Session State Machine
  =====================
  IDLE → START_SESSION → BRIEFING
  BRIEFING → BEGIN_QUESTIONS → QUESTIONING
  QUESTIONING → SUBMIT_ANSWER (correct) → RESULT_CORRECT
  QUESTIONING → SUBMIT_ANSWER (incorrect) → RESULT_INCORRECT
  RESULT_CORRECT → CONTINUE_FROM_CORRECT → QUESTIONING | SESSION_COMPLETE
  RESULT_INCORRECT → VIEW_EXPLANATION → EXPLANATION
  RESULT_INCORRECT → SKIP_EXPLANATION → QUESTIONING | SESSION_COMPLETE
  EXPLANATION → CONTINUE_FROM_EXPLANATION → QUESTIONING | SESSION_COMPLETE
  SESSION_COMPLETE → RESET_SESSION → IDLE
*/

const INITIAL_STATE = {
  status: 'IDLE',
  week: null,
  sessionId: null,
  subject: null,
  sessionTitle: null,
  questions: [],
  currentQuestionIndex: 0,
  sessionXP: 0,
  answers: [],
  lastAnswer: null,
  sessionStartTime: null,
  questionStartTime: null,
  hintsUsed: 0,
  explanationsViewed: 0,
}

function calcXP(isCorrect, hintUsed, viewedExplanationAfterCorrect) {
  if (viewedExplanationAfterCorrect) return 5 // curiosity bonus only, not stacked
  if (isCorrect && !hintUsed) return 15
  if (isCorrect && hintUsed) return 8
  return 0
}

function buildAnswerRecord(question, userAnswer, isCorrect, hintUsed, questionStartTime) {
  return {
    questionId: question.id,
    inputType: question.inputType,
    userAnswer,
    correctAnswer: question.correctAnswer,
    isCorrect,
    hintUsed,
    responseTimeMs: Date.now() - questionStartTime,
    timestamp: new Date().toISOString(),
  }
}

function nextStatus(state, isCorrect) {
  const isLast = state.currentQuestionIndex >= state.questions.length - 1
  if (isCorrect) return isLast ? 'SESSION_COMPLETE' : 'RESULT_CORRECT'
  return 'RESULT_INCORRECT'
}

function sessionReducer(state, action) {
  switch (action.type) {
    case 'START_SESSION':
      return {
        ...INITIAL_STATE,
        status: 'BRIEFING',
        week: action.week,
        sessionId: action.sessionId,
        subject: action.subject,
        sessionTitle: action.sessionTitle,
        questions: action.questions,
        sessionStartTime: Date.now(),
      }

    case 'BEGIN_QUESTIONS':
      return {
        ...state,
        status: 'QUESTIONING',
        currentQuestionIndex: 0,
        questionStartTime: Date.now(),
      }

    case 'SUBMIT_ANSWER': {
      const question = state.questions[state.currentQuestionIndex]
      const isCorrect = action.userAnswer === question.correctAnswer
      const hintUsed = action.hintUsed || false
      const xpEarned = calcXP(isCorrect, hintUsed, false)
      const answerRecord = buildAnswerRecord(question, action.userAnswer, isCorrect, hintUsed, state.questionStartTime)
      const nextSt = nextStatus(state, isCorrect)
      return {
        ...state,
        status: nextSt,
        sessionXP: state.sessionXP + xpEarned,
        answers: [...state.answers, answerRecord],
        lastAnswer: { isCorrect, xpEarned, userAnswer: action.userAnswer, correctAnswer: question.correctAnswer, question },
        hintsUsed: hintUsed ? state.hintsUsed + 1 : state.hintsUsed,
        questionStartTime: Date.now(),
      }
    }

    case 'CONTINUE_FROM_CORRECT': {
      const nextIndex = state.currentQuestionIndex + 1
      const isLast = nextIndex >= state.questions.length
      return {
        ...state,
        status: isLast ? 'SESSION_COMPLETE' : 'QUESTIONING',
        currentQuestionIndex: nextIndex,
        questionStartTime: Date.now(),
      }
    }

    case 'VIEW_EXPLANATION':
      return { ...state, status: 'EXPLANATION', explanationsViewed: state.explanationsViewed + 1 }

    case 'SKIP_EXPLANATION': {
      const nextIndex = state.currentQuestionIndex + 1
      const isLast = nextIndex >= state.questions.length
      return {
        ...state,
        status: isLast ? 'SESSION_COMPLETE' : 'QUESTIONING',
        currentQuestionIndex: nextIndex,
        questionStartTime: Date.now(),
      }
    }

    case 'CONTINUE_FROM_EXPLANATION': {
      const nextIndex = state.currentQuestionIndex + 1
      const isLast = nextIndex >= state.questions.length
      // If player got it correct and viewed explanation = curiosity bonus
      if (state.lastAnswer?.isCorrect) {
        return {
          ...state,
          status: isLast ? 'SESSION_COMPLETE' : 'QUESTIONING',
          currentQuestionIndex: nextIndex,
          sessionXP: state.sessionXP + 5, // curiosity bonus
          questionStartTime: Date.now(),
        }
      }
      return {
        ...state,
        status: isLast ? 'SESSION_COMPLETE' : 'QUESTIONING',
        currentQuestionIndex: nextIndex,
        questionStartTime: Date.now(),
      }
    }

    case 'RESET_SESSION':
      return INITIAL_STATE

    default:
      return state
  }
}

export function useSession() {
  const [session, dispatch] = useReducer(sessionReducer, INITIAL_STATE)

  const startSession = useCallback((week, sessionId, subject, sessionTitle, questions) => {
    dispatch({ type: 'START_SESSION', week, sessionId, subject, sessionTitle, questions })
  }, [])

  const beginQuestions = useCallback(() => {
    dispatch({ type: 'BEGIN_QUESTIONS' })
  }, [])

  const submitAnswer = useCallback((userAnswer, hintUsed = false) => {
    dispatch({ type: 'SUBMIT_ANSWER', userAnswer, hintUsed })
  }, [])

  const continueFromCorrect = useCallback(() => {
    dispatch({ type: 'CONTINUE_FROM_CORRECT' })
  }, [])

  const viewExplanation = useCallback(() => {
    dispatch({ type: 'VIEW_EXPLANATION' })
  }, [])

  const skipExplanation = useCallback(() => {
    dispatch({ type: 'SKIP_EXPLANATION' })
  }, [])

  const continueFromExplanation = useCallback(() => {
    dispatch({ type: 'CONTINUE_FROM_EXPLANATION' })
  }, [])

  const resetSession = useCallback(() => {
    dispatch({ type: 'RESET_SESSION' })
  }, [])

  // Derived values
  const currentQuestion = session.questions[session.currentQuestionIndex] ?? null
  const isLastQuestion = session.currentQuestionIndex >= session.questions.length - 1
  const totalQuestions = session.questions.length
  const correctCount = session.answers.filter(a => a.isCorrect).length
  const accuracy = totalQuestions > 0 ? correctCount / session.answers.length : 0

  function buildSessionRecord() {
    const now = new Date()
    const durationSeconds = Math.round((Date.now() - session.sessionStartTime) / 1000)
    const totalAnswered = session.answers.length
    const correct = session.answers.filter(a => a.isCorrect).length
    const incorrect = totalAnswered - correct

    // Bonus XP
    let bonusXP = 20 // session completion bonus
    if (correct === totalAnswered && totalAnswered > 0) bonusXP += 30 // perfect session
    if (session.hintsUsed === 0) bonusXP += 15 // no hints bonus

    const totalXP = session.sessionXP + bonusXP

    // Compute per-skill correct counts for badge tracking
    const skillCounts = {}
    for (const q of session.questions) {
      const ans = session.answers.find(a => a.questionId === q.id)
      if (ans?.isCorrect && q.skillTag) {
        skillCounts[q.skillTag] = (skillCounts[q.skillTag] ?? 0) + 1
      }
    }

    return {
      id: `${session.week}_${session.sessionId}_${Date.now()}`,
      week: session.week,
      sessionId: session.sessionId,
      subject: session.subject,
      date: now.toISOString().split('T')[0],
      completedAt: now.toISOString(),
      durationSeconds,
      totalQuestions: totalAnswered,
      correct,
      incorrect,
      accuracy: totalAnswered > 0 ? correct / totalAnswered : 0,
      xpEarned: totalXP,
      bonusXP,
      hintsUsed: session.hintsUsed,
      explanationsViewed: session.explanationsViewed,
      answers: session.answers,
      skillCounts,
    }
  }

  return {
    session,
    currentQuestion,
    isLastQuestion,
    totalQuestions,
    correctCount,
    accuracy,
    startSession,
    beginQuestions,
    submitAnswer,
    continueFromCorrect,
    viewExplanation,
    skipExplanation,
    continueFromExplanation,
    resetSession,
    buildSessionRecord,
  }
}
