// ==================== SHARED TYPES ====================
export type Screen = 'login' | 'signup' | 'home' | 'learn' | 'practice' | 'profile' | 'leaderboard'
export type LessonType = 'translate-en-si' | 'translate-si-en' | 'match-pairs' | 'fill-blank' | 'listen-type' | 'choose-correct'
export type Language = 'en' | 'si'

export interface User {
  id: string
  name: string
  email: string
  phone?: string
  location?: string
  avatar?: string
  level: number
  xp: number
  streak: number
  hearts: number
  gems: number
  completedLessons: string[]
  achievements: string[]
  joinDate: string
}

export interface Question {
  id: string
  type: LessonType
  question: string
  questionSi?: string
  correctAnswer: string
  options?: string[]
  pairs?: { en: string; si: string }[]
  hint?: string
  explanation: string
  explanationSi: string
}

export interface Lesson {
  id: string
  unitId: string
  title: string
  titleSi: string
  type: LessonType
  difficulty: number
  xpReward: number
  locked: boolean
  completed: boolean
  stars: number
  questions: Question[]
}

export interface Unit {
  id: string
  title: string
  titleSi: string
  color: string
  lessons: Lesson[]
  locked: boolean
}
