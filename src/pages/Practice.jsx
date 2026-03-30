import React, { useState, useEffect } from 'react'
import { useParams, useNavigate, Link } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { supabase } from '../lib/supabaseClient'
import { useAuthStore } from '../store/authStore'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import {
  X,
  ChevronRight,
  CheckCircle2,
  XCircle,
  Timer,
  Trophy,
  ArrowRight,
  Info,
  Loader2,
  Bookmark
} from 'lucide-react'

export default function Practice() {
  const { id: chapterId } = useParams()
  const navigate = useNavigate()
  const { profile } = useAuthStore()

  const [questions, setQuestions] = useState([])
  const [currentIndex, setCurrentIndex] = useState(0)
  const [selectedAnswer, setSelectedAnswer] = useState(null)
  const [isAnswered, setIsAnswered] = useState(false)
  const [score, setScore] = useState(0)
  const [loading, setLoading] = useState(true)
  const [showResult, setShowResult] = useState(false)
  const [startTime] = useState(Date.now())
  const [timer, setTimer] = useState(0)

  useEffect(() => {
    const fetchQuestions = async () => {
      const { data, error } = await supabase
        .from('questions')
        .select('*')
        .eq('chapter_id', chapterId)
        .limit(10)

      if (data && data.length > 0) {
        setQuestions(data)
      } else {
        // Mock data if no questions in DB yet
        setQuestions([
          {
            id: '1',
            question_text: 'What is the SI unit of Force?',
            options: [
              { id: 0, text: 'Watt' },
              { id: 1, text: 'Joule' },
              { id: 2, text: 'Newton' },
              { id: 3, text: 'Pascal' }
            ],
            correct_answer_index: 2,
            explanation: 'The SI unit of force is the Newton (N), named after Isaac Newton.'
          },
          {
            id: '2',
            question_text: 'Which of the following is a prime number?',
            options: [
              { id: 0, text: '4' },
              { id: 1, text: '9' },
              { id: 2, text: '11' },
              { id: 3, text: '15' }
            ],
            correct_answer_index: 2,
            explanation: 'A prime number is a natural number greater than 1 that is not a product of two smaller natural numbers.'
          }
        ])
      }
      setLoading(false)
    }

    fetchQuestions()
  }, [chapterId])

  useEffect(() => {
    let interval
    if (!showResult && !loading) {
      interval = setInterval(() => {
        setTimer(Math.floor((Date.now() - startTime) / 1000))
      }, 1000)
    }
    return () => clearInterval(interval)
  }, [showResult, loading, startTime])

  const handleAnswer = (index) => {
    if (isAnswered) return
    setSelectedAnswer(index)
    setIsAnswered(true)
    if (index === questions[currentIndex].correct_answer_index) {
      setScore(score + 1)
    }
  }

  const nextQuestion = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1)
      setSelectedAnswer(null)
      setIsAnswered(false)
    } else {
      handleFinish()
    }
  }

  const handleFinish = async () => {
    setShowResult(true)
    const timeSpent = Math.floor((Date.now() - startTime) / 60000)

    // Save progress to Supabase
    if (profile) {
      await supabase.from('user_progress').upsert({
        user_id: profile.id,
        chapter_id: chapterId,
        questions_attempted: questions.length,
        questions_correct: score,
        time_spent_minutes: timeSpent,
        completion_percent: Math.round((score / questions.length) * 100),
        last_studied_at: new Date().toISOString()
      })

      // Update Gyaan Points
      await supabase.rpc('increment_gyaan_points', {
        user_id: profile.id,
        points: score * 10
      })
    }
  }

  const formatTime = (sec) => {
    const mins = Math.floor(sec / 60)
    const s = sec % 60
    return `${mins}:${s < 10 ? '0' : ''}${s}`
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <Loader2 className="w-10 h-10 animate-spin text-indigo" />
      </div>
    )
  }

  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100)
    return (
      <div className="min-h-screen flex items-center justify-center p-4 bg-indigo">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="w-full max-w-md"
        >
          <Card className="p-8 text-center">
            <div className="mb-6 flex justify-center">
              <div className="w-20 h-20 bg-saffron rounded-full flex items-center justify-center text-white shadow-xl shadow-saffron/30">
                <Trophy className="w-10 h-10" />
              </div>
            </div>
            <h2 className="text-3xl font-extrabold text-indigo mb-2">Practice Complete!</h2>
            <p className="text-indigo-mid mb-8 font-medium">You scored {score} out of {questions.length}</p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-indigo-light/30 p-4 rounded-2xl">
                <p className="text-[10px] font-bold text-indigo-mid uppercase mb-1">Accuracy</p>
                <p className="text-2xl font-extrabold text-indigo">{percentage}%</p>
              </div>
              <div className="bg-indigo-light/30 p-4 rounded-2xl">
                <p className="text-[10px] font-bold text-indigo-mid uppercase mb-1">Time Taken</p>
                <p className="text-2xl font-extrabold text-indigo">{formatTime(timer)}</p>
              </div>
            </div>

            <div className="space-y-3">
              <Button className="w-full py-4 text-lg" onClick={() => navigate(`/chapter/${chapterId}`)}>
                Back to Chapter
              </Button>
              <Button variant="outline" className="w-full py-4" onClick={() => window.location.reload()}>
                Try Again
              </Button>
            </div>
          </Card>
        </motion.div>
      </div>
    )
  }

  const currentQuestion = questions[currentIndex]

  return (
    <div className="min-h-screen bg-cream flex flex-col">
      {/* Header */}
      <div className="p-4 sm:p-6 bg-white border-b border-indigo-light flex justify-between items-center sticky top-0 z-40">
        <button onClick={() => navigate(-1)} className="p-2 hover:bg-indigo-light rounded-xl transition-all">
          <X className="w-6 h-6 text-indigo" />
        </button>
        <div className="flex-1 px-4 max-w-xl">
           <div className="h-2 w-full bg-indigo-light rounded-full overflow-hidden">
             <motion.div
               initial={{ width: 0 }}
               animate={{ width: `${((currentIndex + 1) / questions.length) * 100}%` }}
               className="h-full bg-indigo"
             />
           </div>
        </div>
        <div className="flex items-center gap-2 font-bold text-indigo bg-indigo-light/50 px-3 py-1.5 rounded-lg text-sm">
          <Timer className="w-4 h-4" /> {formatTime(timer)}
        </div>
      </div>

      <main className="flex-1 p-4 sm:p-6 flex flex-col max-w-3xl mx-auto w-full">
        <div className="mb-8 flex justify-between items-start">
           <div>
             <span className="text-saffron font-bold text-xs uppercase tracking-widest">Question {currentIndex + 1} of {questions.length}</span>
             <h2 className="text-2xl font-extrabold text-indigo mt-1">{currentQuestion.question_text}</h2>
           </div>
           <button className="p-2 text-indigo-mid opacity-30 hover:opacity-100 transition-all">
             <Bookmark className="w-6 h-6" />
           </button>
        </div>

        {currentQuestion.question_image_url && (
          <img
            src={currentQuestion.question_image_url}
            alt="Question"
            className="mb-8 rounded-2xl border border-indigo-light max-h-64 object-contain mx-auto"
          />
        )}

        <div className="space-y-4 mb-8">
          {currentQuestion.options.map((option, idx) => {
            const isCorrect = idx === currentQuestion.correct_answer_index
            const isSelected = selectedAnswer === idx

            let btnClass = "border-indigo-light bg-white hover:border-indigo-mid"
            if (isAnswered) {
              if (isCorrect) btnClass = "border-green bg-green/10 text-green"
              else if (isSelected) btnClass = "border-red-500 bg-red-50/50 text-red-500"
              else btnClass = "border-indigo-light opacity-50 bg-white"
            } else if (isSelected) {
              btnClass = "border-indigo bg-indigo text-white"
            }

            return (
              <button
                key={idx}
                disabled={isAnswered}
                onClick={() => handleAnswer(idx)}
                className={`w-full p-5 text-left rounded-2xl border-2 transition-all font-bold flex items-center justify-between group ${btnClass}`}
              >
                <div className="flex items-center gap-4">
                  <span className={`w-8 h-8 rounded-lg flex items-center justify-center border-2 transition-all ${
                    isSelected ? 'bg-white/20 border-white' : 'bg-indigo-light/50 border-transparent'
                  }`}>
                    {String.fromCharCode(65 + idx)}
                  </span>
                  {option.text}
                </div>
                {isAnswered && isCorrect && <CheckCircle2 className="w-6 h-6" />}
                {isAnswered && isSelected && !isCorrect && <XCircle className="w-6 h-6" />}
              </button>
            )
          })}
        </div>

        <AnimatePresence>
          {isAnswered && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-auto space-y-6"
            >
              <Card className="p-6 bg-indigo-light/20 border-indigo-light">
                <div className="flex items-center gap-2 text-indigo font-bold mb-2">
                  <Info className="w-4 h-4" /> Explanation
                </div>
                <p className="text-sm text-indigo-mid leading-relaxed font-medium">
                  {currentQuestion.explanation}
                </p>
              </Card>

              <Button onClick={nextQuestion} className="w-full py-4 text-lg rounded-2xl flex items-center justify-center gap-2">
                {currentIndex === questions.length - 1 ? 'Finish Practice' : 'Next Question'}
                <ChevronRight className="w-5 h-5" />
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}
