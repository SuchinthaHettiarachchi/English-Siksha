import { useState } from 'react'
import { 
  LogOut, Flame, Heart, Award, Home, Trophy, User
} from 'lucide-react'
import { LoginScreen, SignupScreen, NavButton, LearnScreen, LessonScreen, ProfileScreen, LeaderboardScreen } from './components'
import type { Screen, User as UserType, Lesson, Unit } from './types'
import './App.css'

// ==================== MAIN APP ====================
function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>('login')
  const [currentUser, setCurrentUser] = useState<UserType | null>(null)
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null)
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0)
  const [userAnswer, setUserAnswer] = useState('')
  const [showResult, setShowResult] = useState(false)
  const [isCorrect, setIsCorrect] = useState(false)
  const [lessonScore, setLessonScore] = useState(0)
  const [lessonComplete, setLessonComplete] = useState(false)

  // Sample user data (in production, this would come from a backend)
  const [users, setUsers] = useState<UserTypeType[]>([
    {
      id: '1',
      name: 'Kasun Perera',
      email: 'kasun@example.com',
      phone: '+94 77 123 4567',
      location: 'Colombo, Sri Lanka',
      level: 5,
      xp: 1250,
      streak: 7,
      hearts: 5,
      gems: 120,
      completedLessons: ['1-1', '1-2', '2-1'],
      achievements: ['first-lesson', 'week-streak'],
      joinDate: '2026-01-15'
    }
  ])

  // Units and Lessons Data
  const units: Unit[] = [
    {
      id: '1',
      title: 'Basics',
      titleSi: 'මූලික කරුණු',
      color: 'bg-green-500',
      locked: false,
      lessons: [
        {
          id: '1-1',
          unitId: '1',
          title: 'Greetings',
          titleSi: 'ආචාර',
          type: 'translate-en-si',
          difficulty: 1,
          xpReward: 10,
          locked: false,
          completed: currentUser?.completedLessons.includes('1-1') || false,
          stars: 3,
          questions: [
            {
              id: 'q1',
              type: 'translate-en-si',
              question: 'Translate to Sinhala: Hello',
              correctAnswer: 'හෙලෝ',
              options: ['හෙලෝ', 'සුභ දවසක්', 'ගුඩ් මෝනිං', 'ආයුබෝවන්'],
              explanation: '"Hello" translates to "හෙලෝ" in Sinhala',
              explanationSi: '"Hello" යන්න සිංහලෙන් "හෙලෝ" යි'
            },
            {
              id: 'q2',
              type: 'translate-en-si',
              question: 'Translate to Sinhala: Good morning',
              correctAnswer: 'සුභ උදෑසනක්',
              options: ['සුභ උදෑසනක්', 'සුභ සන්ධ්‍යාවක්', 'හෙලෝ', 'ගුඩ් නයිට්'],
              explanation: '"Good morning" is "සුභ උදෑසනක්" in Sinhala',
              explanationSi: '"Good morning" යන්න සිංහලෙන් "සුභ උදෑසනක්" යි'
            },
            {
              id: 'q3',
              type: 'translate-en-si',
              question: 'Translate to Sinhala: Thank you',
              correctAnswer: 'ස්තූතියි',
              options: ['ස්තූතියි', 'සමාවෙන්න', 'කරුණාකර', 'අලුත් අවුරුද්දක්'],
              explanation: '"Thank you" is "ස්තූතියි" in Sinhala',
              explanationSi: '"Thank you" යන්න සිංහලෙන් "ස්තූතියි" යි'
            }
          ]
        },
        {
          id: '1-2',
          unitId: '1',
          title: 'Common Phrases',
          titleSi: 'සාමාන්‍ය වාක්‍ය ඛණ්ඩ',
          type: 'translate-si-en',
          difficulty: 1,
          xpReward: 10,
          locked: false,
          completed: currentUser?.completedLessons.includes('1-2') || false,
          stars: 2,
          questions: [
            {
              id: 'q4',
              type: 'translate-si-en',
              question: 'Translate to English: කොහොමද?',
              correctAnswer: 'How are you?',
              options: ['How are you?', 'What is this?', 'Where are you?', 'Who are you?'],
              explanation: '"කොහොමද?" means "How are you?" in English',
              explanationSi: '"කොහොමද?" යන්න ඉංග්‍රීසියෙන් "How are you?" යි'
            },
            {
              id: 'q5',
              type: 'translate-si-en',
              question: 'Translate to English: මගේ නම කසුන්',
              correctAnswer: 'My name is Kasun',
              options: ['My name is Kasun', 'Your name is Kasun', 'His name is Kasun', 'I am Kasun'],
              explanation: '"මගේ නම කසුන්" translates to "My name is Kasun"',
              explanationSi: '"මගේ නම කසුන්" යන්න ඉංග්‍රීසියෙන් "My name is Kasun" යි'
            },
            {
              id: 'q6',
              type: 'translate-si-en',
              question: 'Translate to English: මට උදව් කරන්න පුළුවන්ද?',
              correctAnswer: 'Can you help me?',
              options: ['Can you help me?', 'Do you need help?', 'I can help you', 'Help me please'],
              explanation: '"මට උදව් කරන්න පුළුවන්ද?" means "Can you help me?"',
              explanationSi: '"මට උදව් කරන්න පුළුවන්ද?" යන්න ඉංග්‍රීසියෙන් "Can you help me?" යි'
            }
          ]
        },
        {
          id: '1-3',
          unitId: '1',
          title: 'Numbers',
          titleSi: 'සංඛ්‍යා',
          type: 'match-pairs',
          difficulty: 2,
          xpReward: 15,
          locked: false,
          completed: false,
          stars: 0,
          questions: [
            {
              id: 'q7',
              type: 'choose-correct',
              question: 'What is "one" in Sinhala?',
              correctAnswer: 'එක',
              options: ['එක', 'දෙක', 'තුන', 'හතර'],
              explanation: '"One" is "එක" in Sinhala',
              explanationSi: '"One" යන්න සිංහලෙන් "එක" යි'
            },
            {
              id: 'q8',
              type: 'choose-correct',
              question: 'What is "ten" in Sinhala?',
              correctAnswer: 'දහය',
              options: ['දහය', 'විස්ස', 'පස්', 'හතර'],
              explanation: '"Ten" is "දහය" in Sinhala',
              explanationSi: '"Ten" යන්න සිංහලෙන් "දහය" යි'
            }
          ]
        }
      ]
    },
    {
      id: '2',
      title: 'Food & Drinks',
      titleSi: 'ආහාර හා පාන',
      color: 'bg-orange-500',
      locked: false,
      lessons: [
        {
          id: '2-1',
          unitId: '2',
          title: 'Common Foods',
          titleSi: 'සාමාන්‍ය ආහාර',
          type: 'translate-en-si',
          difficulty: 2,
          xpReward: 15,
          locked: false,
          completed: currentUser?.completedLessons.includes('2-1') || false,
          stars: 3,
          questions: [
            {
              id: 'q9',
              type: 'translate-en-si',
              question: 'Translate to Sinhala: Rice',
              correctAnswer: 'බත්',
              options: ['බත්', 'රොටි', 'කිරි', 'පැණි'],
              explanation: '"Rice" is "බත්" in Sinhala',
              explanationSi: '"Rice" යන්න සිංහලෙන් "බත්" යි'
            },
            {
              id: 'q10',
              type: 'translate-en-si',
              question: 'Translate to Sinhala: Water',
              correctAnswer: 'වතුර',
              options: ['වතුර', 'කිරි', 'තේ', 'කෝපි'],
              explanation: '"Water" is "වතුර" in Sinhala',
              explanationSi: '"Water" යන්න සිංහලෙන් "වතුර" යි'
            },
            {
              id: 'q11',
              type: 'translate-en-si',
              question: 'Translate to Sinhala: Bread',
              correctAnswer: 'පාන්',
              options: ['පාන්', 'බත්', 'කෑම', 'මාළු'],
              explanation: '"Bread" is "පාන්" in Sinhala',
              explanationSi: '"Bread" යන්න සිංහලෙන් "පාන්" යි'
            }
          ]
        },
        {
          id: '2-2',
          unitId: '2',
          title: 'At Restaurant',
          titleSi: 'අවන්හලේදී',
          type: 'fill-blank',
          difficulty: 3,
          xpReward: 20,
          locked: true,
          completed: false,
          stars: 0,
          questions: []
        }
      ]
    },
    {
      id: '3',
      title: 'Family & Friends',
      titleSi: 'පවුල සහ මිතුරන්',
      color: 'bg-blue-500',
      locked: true,
      lessons: []
    }
  ]

  // Authentication functions
  const handleLogin = (email: string, password: string) => {
    const user = users.find(u => u.email === email)
    if (user) {
      setCurrentUser(user)
      setCurrentScreen('home')
    }
  }

  const handleSignup = (name: string, email: string, password: string) => {
    const newUser: UserType = {
      id: Date.now().toString(),
      name,
      email,
      level: 1,
      xp: 0,
      streak: 0,
      hearts: 5,
      gems: 0,
      completedLessons: [],
      achievements: [],
      joinDate: new Date().toISOString().split('T')[0]
    }
    setUsers([...users, newUser])
    setCurrentUser(newUser)
    setCurrentScreen('home')
  }

  const handleLogout = () => {
    setCurrentUser(null)
    setCurrentScreen('login')
  }

  const updateProfile = (updates: Partial<UserType>) => {
    if (currentUser) {
      const updatedUser = { ...currentUser, ...updates }
      setCurrentUser(updatedUser)
      setUsers(users.map(u => u.id === updatedUser.id ? updatedUser : u))
    }
  }

  // Lesson functions
  const startLesson = (lesson: Lesson) => {
    if (!lesson.locked && currentUser && currentUser.hearts > 0) {
      setSelectedLesson(lesson)
      setCurrentQuestionIndex(0)
      setUserAnswer('')
      setShowResult(false)
      setLessonScore(0)
      setLessonComplete(false)
    }
  }

  const checkAnswer = () => {
    if (!selectedLesson) return
    
    const currentQuestion = selectedLesson.questions[currentQuestionIndex]
    const correct = userAnswer.toLowerCase().trim() === currentQuestion.correctAnswer.toLowerCase().trim()
    
    setIsCorrect(correct)
    setShowResult(true)
    
    if (correct) {
      setLessonScore(lessonScore + 1)
    } else if (currentUser) {
      // Lose a heart for wrong answer
      updateProfile({ hearts: Math.max(0, currentUser.hearts - 1) })
    }
  }

  const nextQuestion = () => {
    if (!selectedLesson) return
    
    if (currentQuestionIndex < selectedLesson.questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1)
      setUserAnswer('')
      setShowResult(false)
    } else {
      // Lesson complete
      completeLessonHandler()
    }
  }

  const completeLessonHandler = () => {
    if (!selectedLesson || !currentUser) return
    
    const percentage = (lessonScore / selectedLesson.questions.length) * 100
    const stars = percentage >= 90 ? 3 : percentage >= 70 ? 2 : percentage >= 50 ? 1 : 0
    
    // Update user progress
    const newXP = currentUser.xp + selectedLesson.xpReward
    const newLevel = Math.floor(newXP / 500) + 1
    const completedLessons = currentUser.completedLessons.includes(selectedLesson.id) 
      ? currentUser.completedLessons 
      : [...currentUser.completedLessons, selectedLesson.id]
    
    updateProfile({
      xp: newXP,
      level: newLevel,
      completedLessons
    })
    
    setLessonComplete(true)
  }

  const closeLesson = () => {
    setSelectedLesson(null)
    setCurrentQuestionIndex(0)
    setUserAnswer('')
    setShowResult(false)
    setLessonScore(0)
    setLessonComplete(false)
  }

  // Render different screens
  if (currentScreen === 'login') {
    return <LoginScreen onLogin={handleLogin} onSwitchToSignup={() => setCurrentScreen('signup')} />
  }

  if (currentScreen === 'signup') {
    return <SignupScreen onSignup={handleSignup} onSwitchToLogin={() => setCurrentScreen('login')} />
  }

  if (!currentUser) {
    return <LoginScreen onLogin={handleLogin} onSwitchToSignup={() => setCurrentScreen('signup')} />
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-purple-50">
      {/* Header */}
      <header className="bg-white border-b-4 border-primary-500 shadow-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <h1 className="text-2xl font-bold text-primary-600">English Siksha</h1>
              <div className="hidden md:flex items-center gap-4">
                <div className="flex items-center gap-1 bg-orange-100 px-3 py-1 rounded-full">
                  <Flame className="text-orange-500" size={18} />
                  <span className="font-bold text-orange-700">{currentUser.streak}</span>
                </div>
                <div className="flex items-center gap-1 bg-red-100 px-3 py-1 rounded-full">
                  <Heart className="text-red-500 fill-red-500" size={18} />
                  <span className="font-bold text-red-700">{currentUser.hearts}</span>
                </div>
                <div className="flex items-center gap-1 bg-blue-100 px-3 py-1 rounded-full">
                  <Award className="text-blue-500" size={18} />
                  <span className="font-bold text-blue-700">{currentUser.gems}</span>
                </div>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <div className="hidden md:block text-right">
                <p className="font-bold text-gray-800">{currentUser.name}</p>
                <p className="text-xs text-gray-600">Level {currentUser.level} • {currentUser.xp} XP</p>
              </div>
              <button
                onClick={() => setCurrentScreen('profile')}
                className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-400 to-primary-600 flex items-center justify-center text-white font-bold text-lg hover:shadow-lg transition-all"
              >
                {currentUser.name.charAt(0).toUpperCase()}
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-6">
        {selectedLesson ? (
          <LessonScreen
            lesson={selectedLesson}
            currentQuestion={currentQuestionIndex}
            userAnswer={userAnswer}
            setUserAnswer={setUserAnswer}
            showResult={showResult}
            isCorrect={isCorrect}
            checkAnswer={checkAnswer}
            nextQuestion={nextQuestion}
            closeLesson={closeLesson}
            lessonComplete={lessonComplete}
            lessonScore={lessonScore}
            hearts={currentUser.hearts}
          />
        ) : (
          <div className="grid lg:grid-cols-[250px_1fr] gap-6">
            {/* Sidebar Navigation */}
            <nav className="bg-white rounded-2xl shadow-lg p-4 h-fit sticky top-24">
              <div className="space-y-2">
                <NavButton
                  icon={<Home size={20} />}
                  label="Learn"
                  active={currentScreen === 'home'}
                  onClick={() => setCurrentScreen('home')}
                />
                <NavButton
                  icon={<Trophy size={20} />}
                  label="Leaderboard"
                  active={currentScreen === 'leaderboard'}
                  onClick={() => setCurrentScreen('leaderboard')}
                />
                <NavButton
                  icon={<User size={20} />}
                  label="Profile"
                  active={currentScreen === 'profile'}
                  onClick={() => setCurrentScreen('profile')}
                />
                <div className="pt-4 border-t">
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-red-50 text-red-600 transition-all"
                  >
                    <LogOut size={20} />
                    <span className="font-semibold">Logout</span>
                  </button>
                </div>
              </div>
            </nav>

            {/* Main Area */}
            <main>
              {currentScreen === 'home' && (
                <LearnScreen units={units} startLesson={startLesson} currentUser={currentUser} />
              )}
              {currentScreen === 'leaderboard' && (
                <LeaderboardScreen users={users} currentUser={currentUser} />
              )}
              {currentScreen === 'profile' && (
                <ProfileScreen user={currentUser} updateProfile={updateProfile} />
              )}
            </main>
          </div>
        )}
      </div>
    </div>
  )
}

export default App
