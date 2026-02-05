import { useState } from 'react'
import { BookOpen, Brain, Trophy, Home, Settings, Volume2, CheckCircle, XCircle, Star } from 'lucide-react'
import './App.css'

// Types
type Section = 'home' | 'lessons' | 'vocabulary' | 'practice' | 'progress'
type Lesson = {
  id: string
  titleEn: string
  titleSi: string
  descriptionSi: string
  content: LessonContent[]
  completed: boolean
}
type LessonContent = {
  type: 'grammar' | 'example' | 'tip'
  en: string
  si: string
  examples?: { en: string; si: string }[]
}
type VocabWord = {
  id: string
  en: string
  si: string
  pronunciation: string
  category: string
  example: { en: string; si: string }
}
type Quiz = {
  id: string
  question: string
  questionSi: string
  options: string[]
  correct: number
  explanation: string
  explanationSi: string
}

function App() {
  const [currentSection, setCurrentSection] = useState<Section>('home')
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null)
  const [quizScore, setQuizScore] = useState(0)
  const [quizAnswers, setQuizAnswers] = useState<number[]>([])
  const [showQuizResults, setShowQuizResults] = useState(false)

  // Sample Data
  const lessons: Lesson[] = [
    {
      id: '1',
      titleEn: 'Basic Greetings',
      titleSi: 'මූලික ආචාර',
      descriptionSi: 'දිනපතා භාවිතා කරන සාමාන්‍ය ආචාර වචන ඉගෙනගන්න',
      completed: false,
      content: [
        {
          type: 'grammar',
          en: 'Hello / Hi',
          si: 'හෙලෝ / හායි - යමෙකු හමුවන විට කියන වචනය',
          examples: [
            { en: 'Hello! How are you?', si: 'හෙලෝ! ඔබට කෙසේද?' },
            { en: 'Hi there!', si: 'හායි!' }
          ]
        },
        {
          type: 'grammar',
          en: 'Good morning / Good afternoon / Good evening',
          si: 'සුබ උදෑසනක් / සුබ සන්ධ්‍යාවක් / සුබ සන්ධ්‍යාවක්',
          examples: [
            { en: 'Good morning, teacher!', si: 'සුබ උදෑසනක්, ගුරුතුමනි!' }
          ]
        },
        {
          type: 'tip',
          en: 'Use "Good morning" until noon, "Good afternoon" until evening, and "Good evening" after sunset.',
          si: 'දහවල් දක්වා "Good morning", සවස දක්වා "Good afternoon", සහ හිරු බසින පසු "Good evening" භාවිතා කරන්න.'
        }
      ]
    },
    {
      id: '2',
      titleEn: 'Present Simple Tense',
      titleSi: 'වර්තමාන සරල කාලය',
      descriptionSi: 'නිතර සිදුවන ක්‍රියා හා සත්‍ය විස්තර කිරීම ඉගෙනගන්න',
      completed: false,
      content: [
        {
          type: 'grammar',
          en: 'I / You / We / They + verb',
          si: 'මම / ඔබ / අපි / ඔවුන් + ක්‍රියාව (මුල් ස්වරූපය)',
          examples: [
            { en: 'I play cricket.', si: 'මම ක්‍රිකට් ක්‍රීඩා කරනවා.' },
            { en: 'They eat rice.', si: 'ඔවුන් බත් කනවා.' }
          ]
        },
        {
          type: 'grammar',
          en: 'He / She / It + verb + s/es',
          si: 'ඔහු / ඇය / එය + ක්‍රියාව + s/es',
          examples: [
            { en: 'She works here.', si: 'ඇය මෙහි වැඩ කරනවා.' },
            { en: 'He goes to school.', si: 'ඔහු පාසලට යනවා.' }
          ]
        },
        {
          type: 'tip',
          en: 'Add "s" or "es" to verbs when using He/She/It',
          si: 'He/She/It සමඟ භාවිතා කරන විට ක්‍රියා පදයට "s" හෝ "es" එකතු කරන්න'
        }
      ]
    },
    {
      id: '3',
      titleEn: 'Common Adjectives',
      titleSi: 'සාමාන්‍ය විශේෂණ',
      descriptionSi: 'දේවල් විස්තර කිරීමට භාවිතා වන වචන',
      completed: false,
      content: [
        {
          type: 'grammar',
          en: 'Big / Small',
          si: 'විශාල / කුඩා',
          examples: [
            { en: 'A big house', si: 'විශාල නිවසක්' },
            { en: 'A small car', si: 'කුඩා කාර් එකක්' }
          ]
        },
        {
          type: 'grammar',
          en: 'Hot / Cold',
          si: 'උණුසුම් / සීතල',
          examples: [
            { en: 'Hot tea', si: 'උණුසුම් තේ' },
            { en: 'Cold water', si: 'සීතල වතුර' }
          ]
        }
      ]
    }
  ]

  const vocabulary: VocabWord[] = [
    { id: '1', en: 'Family', si: 'පවුල', pronunciation: 'fæm-ə-lee', category: 'Relationships', example: { en: 'My family is big', si: 'මගේ පවුල විශාලයි' } },
    { id: '2', en: 'Friend', si: 'මිතුරා', pronunciation: 'frend', category: 'Relationships', example: { en: 'She is my friend', si: 'ඇය මගේ මිතුරියයි' } },
    { id: '3', en: 'Book', si: 'පොත', pronunciation: 'bʊk', category: 'Objects', example: { en: 'I read a book', si: 'මම පොතක් කියවනවා' } },
    { id: '4', en: 'Water', si: 'වතුර', pronunciation: 'wɔː-tər', category: 'Food & Drink', example: { en: 'Please give me water', si: 'කරුණාකර මට වතුර දෙන්න' } },
    { id: '5', en: 'House', si: 'නිවස', pronunciation: 'haʊs', category: 'Places', example: { en: 'This is my house', si: 'මේ මගේ නිවසයි' } },
    { id: '6', en: 'School', si: 'පාසල', pronunciation: 'skuːl', category: 'Places', example: { en: 'I go to school', si: 'මම පාසලට යනවා' } },
  ]

  const quizzes: Quiz[] = [
    {
      id: '1',
      question: 'Complete: She ___ to school every day.',
      questionSi: 'සම්පූර්ණ කරන්න: ඇය සෑම දිනකම පාසලට ___.',
      options: ['go', 'goes', 'going', 'gone'],
      correct: 1,
      explanation: 'Use "goes" with She/He/It in present simple',
      explanationSi: 'She/He/It සමඟ present simple හි "goes" භාවිතා කරන්න'
    },
    {
      id: '2',
      question: 'What is the correct greeting in the morning?',
      questionSi: 'උදෑසන නිවැරදි ආචාරය කුමක්ද?',
      options: ['Good night', 'Good morning', 'Good evening', 'Good afternoon'],
      correct: 1,
      explanation: '"Good morning" is used from sunrise until noon',
      explanationSi: 'හිරු නැගීමේ සිට දහවල් දක්වා "Good morning" භාවිතා කරනවා'
    },
    {
      id: '3',
      question: 'Choose the opposite: Big',
      questionSi: 'විරුද්ධ වචනය තෝරන්න: විශාල',
      options: ['Large', 'Small', 'Huge', 'Great'],
      correct: 1,
      explanation: 'Small is the opposite of Big',
      explanationSi: 'Small (කුඩා) යනු Big (විශාල) හි විරුද්ධ වචනයයි'
    }
  ]

  const handleQuizAnswer = (questionIndex: number, answerIndex: number) => {
    const newAnswers = [...quizAnswers]
    newAnswers[questionIndex] = answerIndex
    setQuizAnswers(newAnswers)
  }

  const submitQuiz = () => {
    const score = quizAnswers.reduce((acc, answer, index) => {
      return answer === quizzes[index].correct ? acc + 1 : acc
    }, 0)
    setQuizScore(score)
    setShowQuizResults(true)
  }

  const resetQuiz = () => {
    setQuizAnswers([])
    setQuizScore(0)
    setShowQuizResults(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {/* Header */}
      <header className="bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg">
        <div className="container mx-auto px-4 py-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-display font-bold tracking-tight">English Siksha</h1>
              <p className="text-primary-100 font-sinhala text-sm mt-1">ඉංග්‍රීසි භාෂාව ඉගෙනගන්න</p>
            </div>
            <div className="flex gap-2">
              <Star className="text-yellow-300 fill-yellow-300" size={24} />
              <Star className="text-yellow-300 fill-yellow-300" size={24} />
              <Star className="text-yellow-300 fill-yellow-300" size={24} />
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-8">
        <div className="grid lg:grid-cols-[250px_1fr] gap-6">
          {/* Sidebar Navigation */}
          <nav className="bg-white rounded-2xl shadow-lg p-4 h-fit sticky top-4">
            <div className="space-y-2">
              <NavButton
                icon={<Home size={20} />}
                label="මුල් පිටුව"
                labelEn="Home"
                active={currentSection === 'home'}
                onClick={() => setCurrentSection('home')}
              />
              <NavButton
                icon={<BookOpen size={20} />}
                label="පාඩම්"
                labelEn="Lessons"
                active={currentSection === 'lessons'}
                onClick={() => { setCurrentSection('lessons'); setSelectedLesson(null) }}
              />
              <NavButton
                icon={<Brain size={20} />}
                label="වචන"
                labelEn="Vocabulary"
                active={currentSection === 'vocabulary'}
                onClick={() => setCurrentSection('vocabulary')}
              />
              <NavButton
                icon={<Trophy size={20} />}
                label="පුහුණුව"
                labelEn="Practice"
                active={currentSection === 'practice'}
                onClick={() => { setCurrentSection('practice'); resetQuiz() }}
              />
            </div>
          </nav>

          {/* Main Content */}
          <main className="bg-white rounded-2xl shadow-lg p-8">
            {currentSection === 'home' && (
              <HomeSection setCurrentSection={setCurrentSection} />
            )}
            
            {currentSection === 'lessons' && !selectedLesson && (
              <LessonsSection lessons={lessons} setSelectedLesson={setSelectedLesson} />
            )}
            
            {currentSection === 'lessons' && selectedLesson && (
              <LessonDetail lesson={selectedLesson} onBack={() => setSelectedLesson(null)} />
            )}
            
            {currentSection === 'vocabulary' && (
              <VocabularySection vocabulary={vocabulary} />
            )}
            
            {currentSection === 'practice' && (
              <PracticeSection 
                quizzes={quizzes}
                quizAnswers={quizAnswers}
                handleQuizAnswer={handleQuizAnswer}
                submitQuiz={submitQuiz}
                showQuizResults={showQuizResults}
                quizScore={quizScore}
                resetQuiz={resetQuiz}
              />
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

// Components
function NavButton({ icon, label, labelEn, active, onClick }: { icon: React.ReactNode; label: string; labelEn: string; active: boolean; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
        active 
          ? 'bg-gradient-to-r from-primary-500 to-primary-600 text-white shadow-md' 
          : 'hover:bg-primary-50 text-gray-700'
      }`}
    >
      {icon}
      <div className="text-left">
        <div className="text-sm font-semibold">{labelEn}</div>
        <div className="text-xs font-sinhala opacity-80">{label}</div>
      </div>
    </button>
  )
}

function HomeSection({ setCurrentSection }: { setCurrentSection: (section: Section) => void }) {
  return (
    <div className="space-y-8">
      <div className="text-center py-8">
        <h2 className="text-4xl font-display font-bold text-gray-800 mb-4">
          Welcome to English Siksha
        </h2>
        <p className="text-xl font-sinhala text-gray-600 mb-8">
          ඉංග්‍රීසි භාෂාව ඉගෙනීමේ ඔබේ ගමන ආරම්භ කරන්න
        </p>
        <div className="inline-block bg-gradient-to-r from-primary-400 to-secondary-400 p-1 rounded-2xl">
          <div className="bg-white px-6 py-3 rounded-xl">
            <p className="text-gray-700 font-semibold">
              Learn English the easy way, with Sinhala support! 🇱🇰
            </p>
          </div>
        </div>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <FeatureCard
          icon={<BookOpen size={40} className="text-primary-500" />}
          title="පාඩම්"
          titleEn="Lessons"
          description="සිංහලෙන් පැහැදිලි කළ ඉංග්‍රීසි පාඩම්"
          onClick={() => setCurrentSection('lessons')}
        />
        <FeatureCard
          icon={<Brain size={40} className="text-secondary-500" />}
          title="වචන භාණ්ඩාගාරය"
          titleEn="Vocabulary"
          description="දෛනික වචන සහ අර්ථ ඉගෙන ගන්න"
          onClick={() => setCurrentSection('vocabulary')}
        />
        <FeatureCard
          icon={<Trophy size={40} className="text-amber-500" />}
          title="පුහුණු වීම"
          titleEn="Practice"
          description="ප්‍රශ්න සහ ක්‍රියාකාරකම් මගින් පුහුණු වන්න"
          onClick={() => setCurrentSection('practice')}
        />
      </div>

      <div className="bg-gradient-to-r from-primary-50 to-secondary-50 rounded-xl p-6 border-2 border-primary-200">
        <h3 className="text-lg font-bold text-gray-800 mb-2 flex items-center gap-2">
          <Volume2 size={20} className="text-primary-600" />
          Quick Tip - ඉක්මන් උපදෙස්
        </h3>
        <p className="text-gray-700 font-sinhala">
          දිනකට විනාඩි 15ක්වත් ඉගෙනීම ඔබේ ඉංග්‍රීසි දැනුම වැඩි දියුණු කරයි!
        </p>
        <p className="text-gray-600 text-sm mt-1">
          Just 15 minutes a day improves your English!
        </p>
      </div>
    </div>
  )
}

function FeatureCard({ icon, title, titleEn, description, onClick }: { icon: React.ReactNode; title: string; titleEn: string; description: string; onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="bg-gradient-to-br from-white to-gray-50 rounded-2xl p-6 border-2 border-gray-200 hover:border-primary-300 hover:shadow-xl transition-all group"
    >
      <div className="flex justify-center mb-4 group-hover:scale-110 transition-transform">
        {icon}
      </div>
      <h3 className="text-lg font-bold text-gray-800 mb-1">{titleEn}</h3>
      <p className="text-sm font-sinhala text-primary-600 font-semibold mb-2">{title}</p>
      <p className="text-sm text-gray-600 font-sinhala">{description}</p>
    </button>
  )
}

function LessonsSection({ lessons, setSelectedLesson }: { lessons: Lesson[]; setSelectedLesson: (lesson: Lesson) => void }) {
  return (
    <div>
      <h2 className="text-3xl font-display font-bold text-gray-800 mb-2">English Lessons</h2>
      <p className="text-gray-600 font-sinhala mb-6">ඉංග්‍රීසි පාඩම්</p>
      
      <div className="grid gap-4">
        {lessons.map((lesson, index) => (
          <button
            key={lesson.id}
            onClick={() => setSelectedLesson(lesson)}
            className="bg-gradient-to-r from-primary-50 to-amber-50 rounded-xl p-6 border-2 border-primary-200 hover:border-primary-400 hover:shadow-lg transition-all text-left group"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-primary-500 text-white flex items-center justify-center font-bold">
                    {index + 1}
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-gray-800 group-hover:text-primary-600 transition-colors">
                      {lesson.titleEn}
                    </h3>
                    <p className="text-sm font-sinhala text-primary-700 font-semibold">{lesson.titleSi}</p>
                  </div>
                </div>
                <p className="text-gray-700 font-sinhala ml-13">{lesson.descriptionSi}</p>
              </div>
              {lesson.completed && (
                <CheckCircle className="text-green-500 flex-shrink-0" size={24} />
              )}
            </div>
          </button>
        ))}
      </div>
    </div>
  )
}

function LessonDetail({ lesson, onBack }: { lesson: Lesson; onBack: () => void }) {
  return (
    <div>
      <button
        onClick={onBack}
        className="mb-4 text-primary-600 hover:text-primary-700 font-semibold flex items-center gap-2"
      >
        ← Back to Lessons
      </button>
      
      <div className="bg-gradient-to-r from-primary-500 to-primary-600 rounded-2xl p-6 text-white mb-6">
        <h2 className="text-3xl font-display font-bold mb-2">{lesson.titleEn}</h2>
        <p className="text-primary-100 font-sinhala text-lg">{lesson.titleSi}</p>
      </div>

      <div className="space-y-6">
        {lesson.content.map((item, index) => (
          <div key={index} className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-6 border-2 border-gray-200">
            {item.type === 'grammar' && (
              <>
                <div className="mb-4 pb-4 border-b-2 border-primary-200">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{item.en}</h3>
                  <p className="text-gray-700 font-sinhala">{item.si}</p>
                </div>
                {item.examples && (
                  <div className="space-y-3">
                    <p className="text-sm font-semibold text-primary-600 uppercase tracking-wide">Examples:</p>
                    {item.examples.map((example, i) => (
                      <div key={i} className="bg-white rounded-lg p-4 border border-primary-200">
                        <p className="text-gray-800 font-medium mb-1">{example.en}</p>
                        <p className="text-gray-600 font-sinhala text-sm">{example.si}</p>
                      </div>
                    ))}
                  </div>
                )}
              </>
            )}
            {item.type === 'tip' && (
              <div className="bg-amber-50 rounded-lg p-4 border-l-4 border-amber-400">
                <p className="text-sm font-semibold text-amber-800 mb-2 flex items-center gap-2">
                  <Volume2 size={16} /> Tip:
                </p>
                <p className="text-gray-800 mb-1">{item.en}</p>
                <p className="text-gray-700 font-sinhala text-sm">{item.si}</p>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  )
}

function VocabularySection({ vocabulary }: { vocabulary: VocabWord[] }) {
  const categories = Array.from(new Set(vocabulary.map(v => v.category)))
  
  return (
    <div>
      <h2 className="text-3xl font-display font-bold text-gray-800 mb-2">Vocabulary</h2>
      <p className="text-gray-600 font-sinhala mb-6">වචන භාණ්ඩාගාරය</p>

      {categories.map(category => (
        <div key={category} className="mb-8">
          <h3 className="text-xl font-bold text-primary-600 mb-4 flex items-center gap-2">
            <div className="w-1 h-6 bg-primary-500 rounded"></div>
            {category}
          </h3>
          <div className="grid md:grid-cols-2 gap-4">
            {vocabulary.filter(v => v.category === category).map(word => (
              <div key={word.id} className="bg-gradient-to-br from-white to-secondary-50 rounded-xl p-5 border-2 border-secondary-200 hover:shadow-lg transition-all">
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="text-2xl font-bold text-gray-800">{word.en}</h4>
                    <p className="text-lg font-sinhala text-secondary-700 font-semibold">{word.si}</p>
                  </div>
                  <button className="text-primary-500 hover:text-primary-700 transition-colors">
                    <Volume2 size={20} />
                  </button>
                </div>
                <p className="text-sm text-gray-500 italic mb-3">/{word.pronunciation}/</p>
                <div className="bg-white rounded-lg p-3 border border-secondary-200">
                  <p className="text-sm text-gray-800 mb-1">{word.example.en}</p>
                  <p className="text-sm text-gray-600 font-sinhala">{word.example.si}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}

function PracticeSection({ quizzes, quizAnswers, handleQuizAnswer, submitQuiz, showQuizResults, quizScore, resetQuiz }: {
  quizzes: Quiz[]
  quizAnswers: number[]
  handleQuizAnswer: (q: number, a: number) => void
  submitQuiz: () => void
  showQuizResults: boolean
  quizScore: number
  resetQuiz: () => void
}) {
  return (
    <div>
      <h2 className="text-3xl font-display font-bold text-gray-800 mb-2">Practice Quiz</h2>
      <p className="text-gray-600 font-sinhala mb-6">ප්‍රශ්නාවලිය</p>

      {!showQuizResults ? (
        <div className="space-y-6">
          {quizzes.map((quiz, qIndex) => (
            <div key={quiz.id} className="bg-gradient-to-r from-gray-50 to-white rounded-xl p-6 border-2 border-gray-200">
              <div className="mb-4">
                <h3 className="text-lg font-bold text-gray-800 mb-1">
                  Question {qIndex + 1}: {quiz.question}
                </h3>
                <p className="text-sm font-sinhala text-gray-600">{quiz.questionSi}</p>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {quiz.options.map((option, oIndex) => (
                  <button
                    key={oIndex}
                    onClick={() => handleQuizAnswer(qIndex, oIndex)}
                    className={`p-4 rounded-xl border-2 font-medium transition-all ${
                      quizAnswers[qIndex] === oIndex
                        ? 'bg-primary-500 text-white border-primary-600 shadow-md'
                        : 'bg-white text-gray-700 border-gray-300 hover:border-primary-400'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>
          ))}
          
          <button
            onClick={submitQuiz}
            disabled={quizAnswers.length !== quizzes.length}
            className="w-full bg-gradient-to-r from-secondary-500 to-secondary-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Submit Quiz - පිළිතුරු ඉදිරිපත් කරන්න
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="bg-gradient-to-r from-primary-500 to-secondary-500 rounded-2xl p-8 text-center text-white">
            <Trophy size={64} className="mx-auto mb-4" />
            <h3 className="text-3xl font-bold mb-2">Your Score</h3>
            <p className="text-5xl font-display font-bold mb-2">{quizScore} / {quizzes.length}</p>
            <p className="text-xl font-sinhala">
              {quizScore === quizzes.length ? 'විශිෂ්ටයි! 🎉' : 'හොඳයි! දිගටම උත්සාහ කරන්න 💪'}
            </p>
          </div>

          {quizzes.map((quiz, index) => (
            <div key={quiz.id} className="bg-white rounded-xl p-6 border-2 border-gray-200">
              <div className="flex items-start gap-3 mb-3">
                {quizAnswers[index] === quiz.correct ? (
                  <CheckCircle className="text-green-500 flex-shrink-0" size={24} />
                ) : (
                  <XCircle className="text-red-500 flex-shrink-0" size={24} />
                )}
                <div className="flex-1">
                  <h4 className="font-bold text-gray-800 mb-1">{quiz.question}</h4>
                  <p className="text-sm font-sinhala text-gray-600">{quiz.questionSi}</p>
                </div>
              </div>
              <div className="ml-9">
                <p className="text-sm mb-1">
                  <span className="font-semibold">Your answer:</span>{' '}
                  <span className={quizAnswers[index] === quiz.correct ? 'text-green-600' : 'text-red-600'}>
                    {quiz.options[quizAnswers[index]]}
                  </span>
                </p>
                {quizAnswers[index] !== quiz.correct && (
                  <p className="text-sm mb-2">
                    <span className="font-semibold">Correct answer:</span>{' '}
                    <span className="text-green-600">{quiz.options[quiz.correct]}</span>
                  </p>
                )}
                <div className="bg-blue-50 rounded-lg p-3 mt-2 border border-blue-200">
                  <p className="text-sm text-gray-800">{quiz.explanation}</p>
                  <p className="text-sm text-gray-600 font-sinhala mt-1">{quiz.explanationSi}</p>
                </div>
              </div>
            </div>
          ))}

          <button
            onClick={resetQuiz}
            className="w-full bg-gradient-to-r from-primary-500 to-primary-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transition-all"
          >
            Try Again - නැවත උත්සාහ කරන්න
          </button>
        </div>
      )}
    </div>
  )
}

export default App
