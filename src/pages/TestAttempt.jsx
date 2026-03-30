import React, { useState, useEffect, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  ChevronLeft,
  ChevronRight,
  Flag,
  Timer,
  AlertTriangle,
  CheckCircle2,
  Loader2,
  Maximize2
} from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { supabase } from '../lib/supabaseClient'
import { useAuthStore } from '../store/authStore'

export default function TestAttempt() {
  const { id: testId } = useParams()
  const navigate = useNavigate()
  const { profile } = useAuthStore()

  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [answers, setAnswers] = useState({})
  const [flagged, setFlagged] = useState({})
  const [timeLeft, setTimeLeft] = useState(30 * 60) // 30 mins default
  const [loading, setLoading] = useState(true)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showExitWarning, setShowExitWarning] = useState(false)

  // Fetch test data
  useEffect(() => {
    const fetchTest = async () => {
      // Mocking test questions for now
      const mockQuestions = [
        {
          id: 'q1',
          text: 'The process of conversion of water vapor into water is called:',
          options: ['Evaporation', 'Condensation', 'Sublimation', 'Transpiration'],
          correct: 1
        },
        {
          id: 'q2',
          text: 'Which of these is a linear equation in one variable?',
          options: ['x + y = 5', 'x^2 + 1 = 0', '2x + 3 = 7', 'x + y + z = 10'],
          correct: 2
        },
        {
          id: 'q3',
          text: 'The battle of Panipat was fought in which year?',
          options: ['1526', '1556', '1761', 'All of these'],
          correct: 3
        },
        // Add more mock questions...
      ]

      setQuestions(mockQuestions)
      setLoading(false)
    }

    fetchTest()

    // Timer
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer)
          handleSubmit()
          return 0
        }
        return prev - 1
      })
    }, 1000)

    return () => clearInterval(timer)
  }, [])

  const handleSubmit = useCallback(async () => {
    setIsSubmitting(true)
    // Calculate score
    let score = 0
    questions.forEach((q, idx) => {
      if (answers[idx] === q.correct) score++
    })

    // Save attempt to Supabase
    if (profile) {
      await supabase.from('test_attempts').insert({
        user_id: profile.id,
        test_id: testId,
        answers: answers,
        score: score,
        total_marks: questions.length,
        submitted_at: new Date().toISOString(),
        status: 'submitted'
      })
    }

    navigate(`/test/${testId}/result`)
  }, [answers, questions, profile, testId, navigate])

  const formatTime = (sec) => {
    const mins = Math.floor(sec / 60)
    const s = sec % 60
    return `${mins}:${s < 10 ? '0' : ''}${s}`
  }

  const handleOptionSelect = (idx) => {
    setAnswers({ ...answers, [currentIndex]: idx })
  }

  const toggleFlag = () => {
    setFlagged({ ...flagged, [currentIndex]: !flagged[currentIndex] })
  }

  if (loading) return <div className="h-screen flex items-center justify-center bg-cream"><Loader2 className="w-10 h-10 animate-spin text-indigo" /></div>

  const currentQuestion = questions[currentIndex]

  return (
    <div className="min-h-screen bg-cream flex flex-col select-none">
      {/* Test Header */}
      <header className="bg-white border-b border-indigo-light p-4 sticky top-0 z-50 flex justify-between items-center shadow-sm">
        <div className="flex items-center gap-4">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setShowExitWarning(true)}
            className="text-red-500 hover:bg-red-50"
          >
            <X className="w-5 h-5" />
          </Button>
          <div className="h-8 w-px bg-indigo-light" />
          <div>
            <h2 className="text-sm font-extrabold text-indigo uppercase tracking-wider">Mock Assessment</h2>
            <p className="text-[10px] font-bold text-indigo-mid opacity-50">Question {currentIndex + 1} of {questions.length}</p>
          </div>
        </div>

        <div className={`flex items-center gap-2 px-4 py-2 rounded-xl font-black ${timeLeft < 300 ? 'bg-red-100 text-red-600 animate-pulse' : 'bg-indigo-light text-indigo'}`}>
          <Timer className="w-5 h-5" />
          {formatTime(timeLeft)}
        </div>

        <Button onClick={() => setShowExitWarning(true)} size="sm">Submit Test</Button>
      </header>

      <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
        {/* Question Panel */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-8 lg:p-12">
          <div className="max-w-3xl mx-auto space-y-8">
            <div className="flex justify-between items-start">
               <div className="space-y-2">
                 <span className="px-3 py-1 bg-indigo-light text-indigo text-[10px] font-bold rounded-full uppercase">Multiple Choice</span>
                 <h3 className="text-2xl font-extrabold text-indigo leading-tight">
                   {currentQuestion.text}
                 </h3>
               </div>
               <button
                onClick={toggleFlag}
                className={`p-3 rounded-xl transition-all ${flagged[currentIndex] ? 'bg-saffron text-white' : 'bg-white border border-indigo-light text-indigo-mid hover:border-indigo'}`}
               >
                 <Flag className="w-5 h-5" />
               </button>
            </div>

            <div className="space-y-4">
              {currentQuestion.options.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleOptionSelect(i)}
                  className={`w-full p-6 text-left rounded-2xl border-2 transition-all font-bold flex items-center gap-4 group ${
                    answers[currentIndex] === i
                      ? 'border-indigo bg-indigo text-white shadow-xl shadow-indigo/20'
                      : 'border-indigo-light bg-white hover:border-indigo hover:shadow-lg'
                  }`}
                >
                  <div className={`w-10 h-10 rounded-xl flex items-center justify-center border-2 transition-all ${
                    answers[currentIndex] === i ? 'bg-white/20 border-white' : 'bg-indigo-light/50 border-transparent group-hover:border-indigo-light'
                  }`}>
                    {String.fromCharCode(65 + i)}
                  </div>
                  {option}
                </button>
              ))}
            </div>
          </div>
        </main>

        {/* Navigation Sidebar */}
        <aside className="w-full lg:w-80 bg-white border-l border-indigo-light p-6 overflow-y-auto">
          <h4 className="font-extrabold text-indigo mb-6 flex items-center gap-2">
             <Maximize2 className="w-4 h-4" /> Navigator
          </h4>
          <div className="grid grid-cols-5 gap-3 mb-8">
            {questions.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrentIndex(i)}
                className={`aspect-square rounded-xl text-xs font-black flex items-center justify-center transition-all ${
                  currentIndex === i ? 'ring-2 ring-indigo ring-offset-2' : ''
                } ${
                  answers[i] !== undefined
                    ? 'bg-indigo text-white'
                    : flagged[i]
                      ? 'bg-saffron text-white'
                      : 'bg-indigo-light/30 text-indigo-mid hover:bg-indigo-light/60'
                }`}
              >
                {i + 1}
              </button>
            ))}
          </div>

          <div className="space-y-4 pt-6 border-t border-indigo-light">
             <div className="flex items-center gap-3 text-xs font-bold text-indigo-mid">
                <div className="w-4 h-4 rounded bg-indigo" /> <span>Answered ({Object.keys(answers).length})</span>
             </div>
             <div className="flex items-center gap-3 text-xs font-bold text-indigo-mid">
                <div className="w-4 h-4 rounded bg-saffron" /> <span>Flagged for review ({Object.keys(flagged).filter(f => flagged[f]).length})</span>
             </div>
             <div className="flex items-center gap-3 text-xs font-bold text-indigo-mid">
                <div className="w-4 h-4 rounded bg-indigo-light/30" /> <span>Unvisited</span>
             </div>
          </div>
        </aside>
      </div>

      {/* Control Bar (Mobile) */}
      <footer className="bg-white border-t border-indigo-light p-4 flex justify-between gap-4 lg:px-12">
        <Button
          variant="outline"
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex(currentIndex - 1)}
          className="flex-1 py-4"
        >
          <ChevronLeft className="w-5 h-5 mr-2" /> Previous
        </Button>
        <Button
          onClick={currentIndex === questions.length - 1 ? () => setShowExitWarning(true) : () => setCurrentIndex(currentIndex + 1)}
          className="flex-1 py-4"
        >
          {currentIndex === questions.length - 1 ? 'Finish Test' : 'Next Question'} <ChevronRight className="w-5 h-5 ml-2" />
        </Button>
      </footer>

      {/* Exit/Submit Confirmation Modal */}
      <AnimatePresence>
        {showExitWarning && (
          <div className="fixed inset-0 bg-indigo/60 backdrop-blur-sm z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md"
            >
              <Card className="p-8 text-center">
                <div className="w-16 h-16 bg-saffron/10 text-saffron rounded-full flex items-center justify-center mx-auto mb-6">
                  <AlertTriangle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-extrabold text-indigo mb-2">Submit Assessment?</h3>
                <p className="text-indigo-mid mb-8 font-medium">
                  You have answered {Object.keys(answers).length} out of {questions.length} questions. Are you sure you want to end the test?
                </p>
                <div className="space-y-3">
                  <Button
                    className="w-full py-4 text-lg bg-green hover:bg-green-700 border-none"
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? <Loader2 className="w-6 h-6 animate-spin mx-auto" /> : 'Yes, Submit Now'}
                  </Button>
                  <Button variant="ghost" className="w-full py-4 font-bold" onClick={() => setShowExitWarning(false)}>
                    Go Back to Test
                  </Button>
                </div>
              </Card>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
