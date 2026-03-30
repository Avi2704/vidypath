import React, { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { supabase } from '../lib/supabaseClient'
import { useAuthStore } from '../store/authStore'
import { CheckCircle2, BookOpen, Target, Sparkles, ArrowRight, Loader2 } from 'lucide-react'

const DIAGNOSTIC_QUESTIONS = [
  { id: 1, subject: 'Maths', question: 'What is the value of Pi (π) to two decimal places?', options: ['3.12', '3.14', '3.16', '3.18'], correct: 1 },
  { id: 2, subject: 'Science', question: 'Which planet is known as the Red Planet?', options: ['Venus', 'Mars', 'Jupiter', 'Saturn'], correct: 1 },
  { id: 3, subject: 'English', question: 'Identify the verb in: "The quick brown fox jumps over the lazy dog."', options: ['quick', 'brown', 'jumps', 'lazy'], correct: 2 },
]

export default function Onboarding() {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [answers, setAnswers] = useState({})
  const { user, profile, setProfile } = useAuthStore()
  const navigate = useNavigate()

  // If already completed onboarding, redirect to dashboard
  useEffect(() => {
    if (profile?.onboarding_completed) {
      navigate('/dashboard')
    }
  }, [profile, navigate])

  const handleCompleteOnboarding = async () => {
    if (loading) return
    setLoading(true)

    // Safety timer: If database is stuck, force navigate after 2 seconds
    const forceTimer = setTimeout(() => {
      console.log("Forcing navigation to dashboard...")
      navigate('/dashboard')
    }, 2000)

    try {
      // Use user from store if available, else fetch from auth
      let currentUser = user
      if (!currentUser) {
        const { data: { user: fetchedUser } } = await supabase.auth.getUser()
        currentUser = fetchedUser
      }

      if (currentUser) {
        // Attempt to update the profile in database
        const { data, error } = await supabase
          .from('profiles')
          .update({ onboarding_completed: true })
          .eq('id', currentUser.id)
          .select()
          .single()

        if (!error && data) {
          setProfile(data)
        } else {
          // If update fails, update local state at least
          setProfile({ ...profile, onboarding_completed: true })
        }
      } else {
        // If no user found, still try to move forward for demo purposes
        setProfile({ ...profile, onboarding_completed: true })
      }
    } catch (err) {
      console.warn("Onboarding completion error:", err)
    } finally {
      clearTimeout(forceTimer)
      navigate('/dashboard')
      setLoading(false)
    }
  }

  const nextStep = () => setStep(step + 1)

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-4 bg-indigo-light/20">
      <div className="w-full max-w-2xl">
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="text-center"
            >
              <div className="mb-8 flex justify-center">
                <div className="w-24 h-24 bg-saffron rounded-full flex items-center justify-center shadow-xl shadow-saffron/20">
                  <Sparkles className="w-12 h-12 text-white" />
                </div>
              </div>
              <h1 className="text-4xl font-extrabold text-indigo mb-4 tracking-tight">Welcome to VidyaPath!</h1>
              <p className="text-xl text-indigo-mid mb-12 opacity-80 font-medium leading-relaxed">
                We're excited to help you excel in your studies. Let's personalize your learning path in 2 minutes.
              </p>

              <div className="grid md:grid-cols-3 gap-6 mb-12">
                {[
                  { icon: Target, title: 'Adaptive Learning', desc: 'Content that evolves with your progress' },
                  { icon: BookOpen, title: 'Expert Content', desc: 'NCERT aligned solutions and notes' },
                  { icon: Sparkles, title: 'AI Tutor', desc: '24/7 help with any doubt instantly' },
                ].map((item, i) => (
                  <Card key={i} className="p-4 bg-white/50 border-none shadow-sm flex flex-col items-center">
                    <item.icon className="w-8 h-8 text-saffron mb-3" />
                    <h3 className="font-bold text-indigo text-sm mb-1">{item.title}</h3>
                    <p className="text-xs text-indigo-mid opacity-70 text-center">{item.desc}</p>
                  </Card>
                ))}
              </div>

              <Button onClick={nextStep} className="px-12 py-4 text-lg rounded-2xl flex items-center gap-2 mx-auto shadow-lg active:scale-95 transition-all">
                Let's Go <ArrowRight className="w-5 h-5" />
              </Button>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
            >
              <div className="mb-8 text-center sm:text-left">
                <span className="text-saffron font-bold text-sm tracking-widest uppercase">Quick Check</span>
                <h2 className="text-3xl font-extrabold text-indigo mt-1 tracking-tight">Diagnostic Quiz</h2>
                <p className="text-indigo-mid opacity-70 font-medium">Help us identify your strong and weak topics.</p>
              </div>

              <div className="space-y-6">
                {DIAGNOSTIC_QUESTIONS.map((q, idx) => (
                  <Card key={q.id} className="p-6 border-indigo-light/50">
                    <div className="flex justify-between items-start mb-4">
                      <span className="px-3 py-1 bg-indigo-light text-indigo text-[10px] font-black rounded-full uppercase tracking-wider">
                        {q.subject}
                      </span>
                      <span className="text-indigo-mid text-[10px] font-black opacity-30 uppercase tracking-widest">Q{idx + 1}/3</span>
                    </div>
                    <p className="text-lg font-extrabold text-indigo mb-6 leading-tight">{q.question}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      {q.options.map((opt, i) => (
                        <button
                          key={i}
                          onClick={() => setAnswers({ ...answers, [q.id]: i })}
                          className={`p-4 text-left rounded-xl border-2 transition-all font-bold text-sm ${
                            answers[q.id] === i
                              ? 'border-indigo bg-indigo text-white shadow-xl shadow-indigo/20 scale-[1.02]'
                              : 'border-indigo-light/30 bg-white hover:border-indigo-mid/50 text-indigo-mid'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </Card>
                ))}
              </div>

              <div className="mt-12 flex justify-center">
                <Button onClick={nextStep} className="px-12 py-4 text-lg rounded-2xl shadow-xl shadow-indigo/20 active:scale-95 transition-all">
                  Analyze My Skills
                </Button>
              </div>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center"
            >
              <div className="mb-8 flex justify-center">
                <div className="w-20 h-20 bg-green/10 rounded-full flex items-center justify-center text-green shadow-inner">
                  <CheckCircle2 className="w-12 h-12" />
                </div>
              </div>
              <h2 className="text-3xl font-extrabold text-indigo mb-2 tracking-tight">Study Plan Ready!</h2>
              <p className="text-indigo-mid mb-10 opacity-70 font-medium">Based on your results, we've prioritized 4 chapters in Maths and Science for you.</p>

              <Card className="max-w-md mx-auto p-6 mb-12 text-left border-indigo-light/50">
                <h4 className="font-black text-indigo mb-4 border-b border-indigo-light pb-2 uppercase text-[10px] tracking-[0.2em] opacity-40 text-center">Week 1 Goals</h4>
                <div className="space-y-4">
                  {[
                    { sub: 'Maths', topic: 'Real Numbers', priority: 'High', color: 'red' },
                    { sub: 'Science', topic: 'Chemical Reactions', priority: 'Medium', color: 'blue' },
                    { sub: 'Maths', topic: 'Polynomials', priority: 'Medium', color: 'blue' },
                  ].map((goal, i) => (
                    <div key={i} className="flex items-center gap-4 group">
                      <div className="w-10 h-10 rounded-xl bg-indigo-light flex items-center justify-center font-black text-indigo group-hover:bg-indigo group-hover:text-white transition-all">
                        {goal.sub[0]}
                      </div>
                      <div className="flex-1">
                        <p className="font-bold text-indigo text-sm">{goal.topic}</p>
                        <p className="text-[10px] text-indigo-mid opacity-50 font-black uppercase tracking-widest">{goal.sub}</p>
                      </div>
                      <span className={`text-[10px] font-black px-2 py-0.5 rounded-full uppercase tracking-tighter ${
                        goal.color === 'red' ? 'bg-red-50 text-red-600' : 'bg-blue-50 text-blue-600'
                      }`}>
                        {goal.priority}
                      </span>
                    </div>
                  ))}
                </div>
              </Card>

              <Button
                onClick={handleCompleteOnboarding}
                disabled={loading}
                className="w-full max-w-md py-5 text-xl rounded-2xl shadow-2xl shadow-indigo/20 flex items-center justify-center gap-3 active:scale-95 transition-all"
              >
                {loading ? <Loader2 className="w-8 h-8 animate-spin" /> : 'Enter Dashboard'}
              </Button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
