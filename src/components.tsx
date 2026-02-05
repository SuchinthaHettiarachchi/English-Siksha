import { useState } from 'react'
import { 
  CheckCircle, XCircle, Star, Trophy, Award, Target,
  TrendingUp, Edit2, Mail, Phone, MapPin, Calendar,
  ArrowRight, ArrowLeft, Lock, Heart, Flame, Home
} from 'lucide-react'
import type { User, Lesson, Unit } from './types'

// ==================== LOGIN SCREEN ====================
export function LoginScreen({ onLogin, onSwitchToSignup }: { 
  onLogin: (email: string, password: string) => void
  onSwitchToSignup: () => void
}) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onLogin(email, password)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-500 via-primary-600 to-green-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary-600 mb-2">English Siksha</h1>
          <p className="text-gray-600 font-sinhala">ඉංග්‍රීසි ඉගෙනගන්න</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none"
              placeholder="your@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white py-3 rounded-xl font-bold text-lg hover:shadow-lg transition-all"
          >
            Login
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Don't have an account?{' '}
            <button onClick={onSwitchToSignup} className="text-primary-600 font-bold hover:underline">
              Sign up
            </button>
          </p>
        </div>

        <div className="mt-6 p-4 bg-blue-50 rounded-xl border border-blue-200">
          <p className="text-sm text-gray-700 mb-2"><strong>Demo Account:</strong></p>
          <p className="text-xs text-gray-600">Email: kasun@example.com</p>
          <p className="text-xs text-gray-600">Password: any password</p>
        </div>
      </div>
    </div>
  )
}

// ==================== SIGNUP SCREEN ====================
export function SignupScreen({ onSignup, onSwitchToLogin }: {
  onSignup: (name: string, email: string, password: string) => void
  onSwitchToLogin: () => void
}) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    onSignup(name, email, password)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-500 via-primary-600 to-green-700 flex items-center justify-center p-4">
      <div className="bg-white rounded-3xl shadow-2xl p-8 w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-4xl font-bold text-primary-600 mb-2">Join English Siksha</h1>
          <p className="text-gray-600 font-sinhala">අද ඉගෙනීම ආරම්භ කරන්න</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none"
              placeholder="Kasun Perera"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none"
              placeholder="your@email.com"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-3 border-2 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none"
              placeholder="••••••••"
              required
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white py-3 rounded-xl font-bold text-lg hover:shadow-lg transition-all"
          >
            Create Account
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Already have an account?{' '}
            <button onClick={onSwitchToLogin} className="text-primary-600 font-bold hover:underline">
              Login
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

// ==================== NAVIGATION BUTTON ====================
export function NavButton({ icon, label, active, onClick }: {
  icon: React.ReactNode
  label: string
  active: boolean
  onClick: () => void
}) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        active
          ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-md'
          : 'hover:bg-gray-100 text-gray-700'
      }`}
    >
      {icon}
      <span className="font-semibold">{label}</span>
    </button>
  )
}

// ==================== LEARN SCREEN ====================
export function LearnScreen({ units, startLesson, currentUser }: {
  units: Unit[]
  startLesson: (lesson: Lesson) => void
  currentUser: User
}) {
  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-6 text-white">
        <h2 className="text-3xl font-bold mb-2">Welcome back, {currentUser.name}! 👋</h2>
        <p className="text-primary-100 font-sinhala">නැවත සාදරයෙන් පිළිගනිමු!</p>
        <div className="mt-4 flex gap-4">
          <div className="bg-white/20 rounded-xl px-4 py-2">
            <p className="text-xs text-primary-100">Daily Goal</p>
            <p className="text-lg font-bold">3/5 Lessons</p>
          </div>
          <div className="bg-white/20 rounded-xl px-4 py-2">
            <p className="text-xs text-primary-100">This Week</p>
            <p className="text-lg font-bold">{currentUser.xp} XP</p>
          </div>
        </div>
      </div>

      {units.map((unit, unitIndex) => (
        <div key={unit.id} className="relative">
          {/* Unit Header */}
          <div className="mb-4">
            <div className="flex items-center gap-3">
              <div className={`w-12 h-12 ${unit.color} rounded-xl flex items-center justify-center text-white font-bold text-xl`}>
                {unitIndex + 1}
              </div>
              <div>
                <h3 className="text-xl font-bold text-gray-800">{unit.title}</h3>
                <p className="text-sm text-gray-600 font-sinhala">{unit.titleSi}</p>
              </div>
            </div>
          </div>

          {/* Lessons Path */}
          <div className="space-y-6 ml-6 border-l-4 border-gray-200 pl-8">
            {unit.lessons.map((lesson, lessonIndex) => {
              const canStart = !lesson.locked && currentUser.hearts > 0
              return (
                <div key={lesson.id} className="relative">
                  <div className="absolute -left-[42px] w-6 h-6 bg-white border-4 border-gray-200 rounded-full"></div>
                  
                  <button
                    onClick={() => canStart && startLesson(lesson)}
                    disabled={!canStart}
                    className={`w-full bg-white rounded-2xl p-6 border-4 transition-all ${
                      canStart
                        ? 'border-primary-300 hover:border-primary-500 hover:shadow-xl cursor-pointer'
                        : 'border-gray-200 opacity-60 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex-1 text-left">
                        <div className="flex items-center gap-2 mb-1">
                          {lesson.locked && <Lock size={16} className="text-gray-400" />}
                          {lesson.completed && <CheckCircle size={20} className="text-green-500" />}
                          <h4 className="text-lg font-bold text-gray-800">{lesson.title}</h4>
                        </div>
                        <p className="text-sm text-gray-600 font-sinhala mb-2">{lesson.titleSi}</p>
                        <div className="flex items-center gap-3 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Star size={14} className="text-yellow-500 fill-yellow-500" />
                            +{lesson.xpReward} XP
                          </span>
                          <span>Level {lesson.difficulty}</span>
                        </div>
                      </div>
                      
                      {lesson.completed && lesson.stars > 0 && (
                        <div className="flex gap-1">
                          {[...Array(3)].map((_, i) => (
                            <Star
                              key={i}
                              size={20}
                              className={i < lesson.stars ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}
                            />
                          ))}
                        </div>
                      )}
                    </div>
                  </button>
                </div>
              )
            })}
          </div>

          {unit.locked && (
            <div className="mt-6 p-4 bg-gray-100 rounded-xl border-2 border-dashed border-gray-300 text-center">
              <Lock className="mx-auto mb-2 text-gray-400" size={24} />
              <p className="text-gray-600 font-semibold">Complete previous unit to unlock</p>
            </div>
          )}
        </div>
      ))}
    </div>
  )
}

// ==================== LESSON SCREEN ====================
export function LessonScreen({ lesson, currentQuestion, userAnswer, setUserAnswer, showResult, isCorrect, checkAnswer, nextQuestion, closeLesson, lessonComplete, lessonScore, hearts }: {
  lesson: Lesson
  currentQuestion: number
  userAnswer: string
  setUserAnswer: (answer: string) => void
  showResult: boolean
  isCorrect: boolean
  checkAnswer: () => void
  nextQuestion: () => void
  closeLesson: () => void
  lessonComplete: boolean
  lessonScore: number
  hearts: number
}) {
  const question = lesson.questions[currentQuestion]
  const progress = ((currentQuestion + 1) / lesson.questions.length) * 100

  if (lessonComplete) {
    const percentage = (lessonScore / lesson.questions.length) * 100
    const stars = percentage >= 90 ? 3 : percentage >= 70 ? 2 : percentage >= 50 ? 1 : 0

    return (
      <div className="max-w-2xl mx-auto">
        <div className="bg-white rounded-3xl shadow-2xl p-8 text-center">
          <div className="mb-6">
            <Trophy size={80} className="mx-auto text-yellow-500" />
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">Lesson Complete!</h2>
          <p className="text-xl text-gray-600 font-sinhala mb-8">පාඩම සම්පූර්ණයි!</p>
          
          <div className="bg-gradient-to-r from-primary-50 to-green-50 rounded-2xl p-6 mb-6">
            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-sm text-gray-600">Score</p>
                <p className="text-3xl font-bold text-primary-600">{lessonScore}/{lesson.questions.length}</p>
              </div>
              <div>
                <p className="text-sm text-gray-600">Accuracy</p>
                <p className="text-3xl font-bold text-primary-600">{percentage.toFixed(0)}%</p>
              </div>
            </div>
            
            <div className="flex justify-center gap-2 mb-2">
              {[...Array(3)].map((_, i) => (
                <Star
                  key={i}
                  size={32}
                  className={i < stars ? 'text-yellow-500 fill-yellow-500' : 'text-gray-300'}
                />
              ))}
            </div>
            <p className="text-sm text-gray-600">+{lesson.xpReward} XP Earned!</p>
          </div>

          <button
            onClick={closeLesson}
            className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all"
          >
            Continue Learning
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-6">
        <div className="flex items-center justify-between mb-2">
          <button onClick={closeLesson} className="text-gray-600 hover:text-gray-800">
            <ArrowLeft size={24} />
          </button>
          <div className="flex items-center gap-2 bg-red-100 px-3 py-1 rounded-full">
            <Heart className="text-red-500 fill-red-500" size={18} />
            <span className="font-bold text-red-700">{hearts}</span>
          </div>
        </div>
        <div className="h-3 bg-gray-200 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-primary-500 to-green-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-sm text-gray-600 mt-1">Question {currentQuestion + 1} of {lesson.questions.length}</p>
      </div>

      {/* Question Card */}
      <div className="bg-white rounded-3xl shadow-lg p-8 mb-6">
        <h3 className="text-2xl font-bold text-gray-800 mb-6">{question.question}</h3>
        
        {question.questionSi && (
          <p className="text-lg text-gray-600 font-sinhala mb-6">{question.questionSi}</p>
        )}

        {/* Answer Options */}
        {question.options ? (
          <div className="grid grid-cols-1 gap-3">
            {question.options.map((option, index) => (
              <button
                key={index}
                onClick={() => {
                  if (!showResult) {
                    setUserAnswer(option)
                  }
                }}
                disabled={showResult}
                className={`p-4 rounded-xl border-4 text-left font-semibold transition-all ${
                  showResult
                    ? option === question.correctAnswer
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : option === userAnswer
                      ? 'border-red-500 bg-red-50 text-red-700'
                      : 'border-gray-200 bg-gray-50 text-gray-400'
                    : userAnswer === option
                    ? 'border-primary-500 bg-primary-50 text-primary-700'
                    : 'border-gray-300 hover:border-primary-400 hover:bg-gray-50'
                }`}
              >
                {option}
              </button>
            ))}
          </div>
        ) : (
          <input
            type="text"
            value={userAnswer}
            onChange={(e) => setUserAnswer(e.target.value)}
            disabled={showResult}
            className="w-full px-4 py-4 border-4 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none text-lg"
            placeholder="Type your answer..."
          />
        )}
      </div>

      {/* Result Feedback */}
      {showResult && (
        <div className={`rounded-2xl p-6 mb-6 ${isCorrect ? 'bg-green-50 border-4 border-green-500' : 'bg-red-50 border-4 border-red-500'}`}>
          <div className="flex items-start gap-4">
            {isCorrect ? (
              <CheckCircle size={32} className="text-green-500 flex-shrink-0" />
            ) : (
              <XCircle size={32} className="text-red-500 flex-shrink-0" />
            )}
            <div className="flex-1">
              <h4 className={`text-xl font-bold mb-2 ${isCorrect ? 'text-green-700' : 'text-red-700'}`}>
                {isCorrect ? 'Correct! 🎉' : 'Not quite right'}
              </h4>
              {!isCorrect && (
                <p className="text-gray-700 mb-2">
                  <strong>Correct answer:</strong> {question.correctAnswer}
                </p>
              )}
              <p className="text-gray-700">{question.explanation}</p>
              <p className="text-gray-600 font-sinhala text-sm mt-1">{question.explanationSi}</p>
            </div>
          </div>
        </div>
      )}

      {/* Action Button */}
      {!showResult ? (
        <button
          onClick={checkAnswer}
          disabled={!userAnswer}
          className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Check Answer
        </button>
      ) : (
        <button
          onClick={nextQuestion}
          className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all"
        >
          {currentQuestion < lesson.questions.length - 1 ? 'Next Question' : 'Finish Lesson'}
          <ArrowRight className="inline ml-2" size={20} />
        </button>
      )}
    </div>
  )
}

// ==================== PROFILE SCREEN ====================
export function ProfileScreen({ user, updateProfile }: {
  user: User
  updateProfile: (updates: Partial<User>) => void
}) {
  const [isEditing, setIsEditing] = useState(false)
  const [name, setName] = useState(user.name)
  const [phone, setPhone] = useState(user.phone || '')
  const [location, setLocation] = useState(user.location || '')

  const handleSave = () => {
    updateProfile({ name, phone, location })
    setIsEditing(false)
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Profile Header */}
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-8 text-white">
        <div className="flex items-center gap-6">
          <div className="w-24 h-24 rounded-full bg-white flex items-center justify-center text-primary-600 font-bold text-4xl">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-2">{user.name}</h2>
            <p className="text-primary-100 mb-4">{user.email}</p>
            <div className="flex gap-4">
              <div className="bg-white/20 rounded-lg px-3 py-1">
                <p className="text-xs text-primary-100">Level</p>
                <p className="text-lg font-bold">{user.level}</p>
              </div>
              <div className="bg-white/20 rounded-lg px-3 py-1">
                <p className="text-xs text-primary-100">Total XP</p>
                <p className="text-lg font-bold">{user.xp}</p>
              </div>
              <div className="bg-white/20 rounded-lg px-3 py-1">
                <p className="text-xs text-primary-100">Streak</p>
                <p className="text-lg font-bold">{user.streak} days</p>
              </div>
            </div>
          </div>
          <button
            onClick={() => setIsEditing(!isEditing)}
            className="bg-white text-primary-600 px-4 py-2 rounded-xl font-semibold hover:shadow-lg transition-all"
          >
            <Edit2 size={18} className="inline mr-2" />
            {isEditing ? 'Cancel' : 'Edit'}
          </button>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {/* Personal Info */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Personal Information</h3>
          
          {isEditing ? (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Full Name</label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Phone</label>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none"
                  placeholder="+94 77 123 4567"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Location</label>
                <input
                  type="text"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="w-full px-4 py-2 border-2 border-gray-300 rounded-xl focus:border-primary-500 focus:outline-none"
                  placeholder="Colombo, Sri Lanka"
                />
              </div>
              <button
                onClick={handleSave}
                className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white py-2 rounded-xl font-semibold hover:shadow-lg transition-all"
              >
                Save Changes
              </button>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-gray-700">
                <Mail size={20} className="text-primary-500" />
                <span>{user.email}</span>
              </div>
              {user.phone && (
                <div className="flex items-center gap-3 text-gray-700">
                  <Phone size={20} className="text-primary-500" />
                  <span>{user.phone}</span>
                </div>
              )}
              {user.location && (
                <div className="flex items-center gap-3 text-gray-700">
                  <MapPin size={20} className="text-primary-500" />
                  <span>{user.location}</span>
                </div>
              )}
              <div className="flex items-center gap-3 text-gray-700">
                <Calendar size={20} className="text-primary-500" />
                <span>Joined {new Date(user.joinDate).toLocaleDateString()}</span>
              </div>
            </div>
          )}
        </div>

        {/* Statistics */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Statistics</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between p-3 bg-orange-50 rounded-xl">
              <div className="flex items-center gap-3">
                <Flame className="text-orange-500" size={24} />
                <span className="font-semibold text-gray-700">Current Streak</span>
              </div>
              <span className="text-2xl font-bold text-orange-600">{user.streak}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-xl">
              <div className="flex items-center gap-3">
                <Award className="text-blue-500" size={24} />
                <span className="font-semibold text-gray-700">Gems Collected</span>
              </div>
              <span className="text-2xl font-bold text-blue-600">{user.gems}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-green-50 rounded-xl">
              <div className="flex items-center gap-3">
                <Target className="text-green-500" size={24} />
                <span className="font-semibold text-gray-700">Lessons Completed</span>
              </div>
              <span className="text-2xl font-bold text-green-600">{user.completedLessons.length}</span>
            </div>
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-xl">
              <div className="flex items-center gap-3">
                <TrendingUp className="text-purple-500" size={24} />
                <span className="font-semibold text-gray-700">XP to Next Level</span>
              </div>
              <span className="text-2xl font-bold text-purple-600">{500 - (user.xp % 500)}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Achievements</h3>
        <div className="grid md:grid-cols-3 gap-4">
          {user.achievements.includes('first-lesson') && (
            <div className="bg-gradient-to-br from-yellow-50 to-orange-50 rounded-xl p-4 border-2 border-yellow-200">
              <Trophy className="text-yellow-600 mb-2" size={32} />
              <h4 className="font-bold text-gray-800">First Steps</h4>
              <p className="text-sm text-gray-600">Completed first lesson</p>
            </div>
          )}
          {user.achievements.includes('week-streak') && (
            <div className="bg-gradient-to-br from-orange-50 to-red-50 rounded-xl p-4 border-2 border-orange-200">
              <Flame className="text-orange-600 mb-2" size={32} />
              <h4 className="font-bold text-gray-800">On Fire!</h4>
              <p className="text-sm text-gray-600">7 day streak</p>
            </div>
          )}
          <div className="bg-gray-100 rounded-xl p-4 border-2 border-dashed border-gray-300 text-center opacity-50">
            <Lock className="text-gray-400 mb-2 mx-auto" size={32} />
            <h4 className="font-bold text-gray-600">More to come...</h4>
            <p className="text-sm text-gray-500">Keep learning!</p>
          </div>
        </div>
      </div>
    </div>
  )
}

// ==================== LEADERBOARD SCREEN ====================
export function LeaderboardScreen({ users, currentUser }: {
  users: User[]
  currentUser: User
}) {
  const sortedUsers = [...users].sort((a, b) => b.xp - a.xp)

  return (
    <div className="max-w-3xl mx-auto">
      <div className="bg-gradient-to-r from-yellow-400 to-orange-500 rounded-2xl p-8 text-white mb-6">
        <h2 className="text-3xl font-bold mb-2">Leaderboard 🏆</h2>
        <p className="text-yellow-100 font-sinhala">ප්‍රමුඛතා ලැයිස්තුව</p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="divide-y divide-gray-100">
          {sortedUsers.map((user, index) => (
            <div
              key={user.id}
              className={`p-4 flex items-center gap-4 ${
                user.id === currentUser.id ? 'bg-primary-50' : 'hover:bg-gray-50'
              }`}
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center font-bold ${
                index === 0 ? 'bg-yellow-500 text-white' :
                index === 1 ? 'bg-gray-400 text-white' :
                index === 2 ? 'bg-orange-600 text-white' :
                'bg-gray-200 text-gray-600'
              }`}>
                {index + 1}
              </div>
              
              <div className="flex-1">
                <p className="font-bold text-gray-800">
                  {user.name}
                  {user.id === currentUser.id && (
                    <span className="ml-2 text-xs bg-primary-500 text-white px-2 py-1 rounded-full">You</span>
                  )}
                </p>
                <p className="text-sm text-gray-600">Level {user.level}</p>
              </div>
              
              <div className="text-right">
                <p className="text-2xl font-bold text-primary-600">{user.xp}</p>
                <p className="text-xs text-gray-500">XP</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
