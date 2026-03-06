import week1 from './weeks/week1.json'
import week2 from './weeks/week2.json'
import week3 from './weeks/week3.json'
import week4 from './weeks/week4.json'
import week5 from './weeks/week5.json'
import week6 from './weeks/week6.json'
import week7 from './weeks/week7.json'
import week8 from './weeks/week8.json'

const WEEKS = {
  1: week1,
  2: week2,
  3: week3,
  4: week4,
  5: week5,
  6: week6,
  7: week7,
  8: week8,
}

export function getWeek(week) {
  return WEEKS[week] ?? null
}

export function getSession(week, sessionId) {
  return WEEKS[week]?.sessions.find(s => s.sessionId === sessionId) ?? null
}

export function getAllWeeks() {
  return Object.values(WEEKS)
}

export function getSessionsForWeek(week) {
  return WEEKS[week]?.sessions ?? []
}
