import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import {
  Plus,
  Trash2,
  Save,
  ArrowLeft,
  ChevronRight,
  CheckCircle2,
  FileText,
  Clock,
  Star,
  Type,
  Layout,
  BookOpen,
  HelpCircle,
  Loader2
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../../lib/supabaseClient'

export default function CreateAssessment() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [step, setStep] = useState(1)

  const [assessmentData, setAssessmentData] = useState({
    title: '',
    subject: 'Maths',
    type: 'chapter',
    duration: 30,
    marks: 40,
    difficulty: 'Medium',
    instructions: ''
  })

  const [questions, setQuestions] = useState([
    { id: Date.now(), text: '', options: ['', '', '', ''], correct: 0, explanation: '' }
  ])

  const handleAddQuestion = () => {
    setQuestions([...questions, { id: Date.now(), text: '', options: ['', '', '', ''], correct: 0, explanation: '' }])
  }

  const handleRemoveQuestion = (id) => {
    if (questions.length > 1) {
      setQuestions(questions.filter(q => q.id !== id))
    }
  }

  const updateQuestion = (id, field, value) => {
    setQuestions(questions.map(q => {
      if (q.id === id) return { ...q, [field]: value }
      return q
    }))
  }

  const updateOption = (qId, optIdx, value) => {
    setQuestions(questions.map(q => {
      if (q.id === qId) {
        const newOptions = [...q.options]
        newOptions[optIdx] = value
        return { ...q, options: newOptions }
      }
      return q
    }))
  }

  const handleSubmit = async () => {
    setLoading(true)
    // In real world, save to Supabase 'tests' and 'questions' tables
    console.log("Saving Assessment:", { assessmentData, questions })

    setTimeout(() => {
      setLoading(false)
      alert("Assessment created successfully!")
      navigate('/admin')
    }, 2000)
  }

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto pb-24 lg:pb-8 font-body">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={() => navigate('/admin')} className="p-3 bg-white border border-indigo-light text-indigo rounded-2xl hover:bg-indigo-light transition-all shadow-sm">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <div>
          <h1 className="text-2xl font-black text-indigo tracking-tight">Create New Assessment</h1>
          <p className="text-indigo-mid opacity-50 font-bold text-xs uppercase tracking-widest mt-1">Design board-aligned test modules</p>
        </div>
      </header>

      <div className="flex gap-2 mb-8 bg-indigo-light/20 p-1.5 rounded-2xl max-w-sm">
        <button onClick={() => setStep(1)} className={`flex-1 py-3 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all ${step === 1 ? 'bg-indigo text-white shadow-lg' : 'text-indigo-mid opacity-50'}`}>Basic Info</button>
        <button onClick={() => setStep(2)} className={`flex-1 py-3 rounded-xl font-black uppercase text-[10px] tracking-widest transition-all ${step === 2 ? 'bg-indigo text-white shadow-lg' : 'text-indigo-mid opacity-50'}`}>Questions</button>
      </div>

      <AnimatePresence mode="wait">
        {step === 1 && (
          <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
            <Card className="p-8 border-indigo-light/50">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-6">
                  <div>
                    <label className="block text-xs font-black uppercase text-indigo-mid mb-2 tracking-widest">Test Title</label>
                    <input
                      type="text"
                      value={assessmentData.title}
                      onChange={(e) => setAssessmentData({...assessmentData, title: e.target.value})}
                      placeholder="e.g. Algebra Unit Test #1"
                      className="w-full px-5 py-4 bg-indigo-light/20 border-2 border-transparent focus:border-indigo rounded-2xl outline-none font-bold text-indigo transition-all"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-black uppercase text-indigo-mid mb-2 tracking-widest">Subject</label>
                      <select
                        value={assessmentData.subject}
                        onChange={(e) => setAssessmentData({...assessmentData, subject: e.target.value})}
                        className="w-full px-4 py-4 bg-indigo-light/20 border-2 border-transparent focus:border-indigo rounded-2xl outline-none font-bold text-indigo"
                      >
                        <option>Maths</option>
                        <option>Science</option>
                        <option>English</option>
                        <option>Social Science</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-black uppercase text-indigo-mid mb-2 tracking-widest">Type</label>
                      <select
                        value={assessmentData.type}
                        onChange={(e) => setAssessmentData({...assessmentData, type: e.target.value})}
                        className="w-full px-4 py-4 bg-indigo-light/20 border-2 border-transparent focus:border-indigo rounded-2xl outline-none font-bold text-indigo"
                      >
                        <option value="chapter">Chapter Test</option>
                        <option value="mock">Full Mock</option>
                        <option value="pyq">PYQ</option>
                      </select>
                    </div>
                  </div>
                </div>
                <div className="space-y-6">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-black uppercase text-indigo-mid mb-2 tracking-widest">Duration (min)</label>
                      <input
                        type="number"
                        value={assessmentData.duration}
                        onChange={(e) => setAssessmentData({...assessmentData, duration: parseInt(e.target.value)})}
                        className="w-full px-5 py-4 bg-indigo-light/20 border-2 border-transparent focus:border-indigo rounded-2xl outline-none font-bold text-indigo transition-all"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-black uppercase text-indigo-mid mb-2 tracking-widest">Total Marks</label>
                      <input
                        type="number"
                        value={assessmentData.marks}
                        onChange={(e) => setAssessmentData({...assessmentData, marks: parseInt(e.target.value)})}
                        className="w-full px-5 py-4 bg-indigo-light/20 border-2 border-transparent focus:border-indigo rounded-2xl outline-none font-bold text-indigo transition-all"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase text-indigo-mid mb-2 tracking-widest">Instructions</label>
                    <textarea
                      rows={4}
                      value={assessmentData.instructions}
                      onChange={(e) => setAssessmentData({...assessmentData, instructions: e.target.value})}
                      placeholder="Enter test instructions for students..."
                      className="w-full px-5 py-4 bg-indigo-light/20 border-2 border-transparent focus:border-indigo rounded-2xl outline-none font-bold text-indigo transition-all resize-none"
                    />
                  </div>
                </div>
              </div>
            </Card>
            <div className="flex justify-end">
              <Button onClick={() => setStep(2)} className="px-12 h-16 rounded-2xl text-lg flex items-center gap-3">
                Next: Add Questions <ChevronRight className="w-5 h-5" />
              </Button>
            </div>
          </motion.div>
        )}

        {step === 2 && (
          <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
            {questions.map((q, idx) => (
              <Card key={q.id} className="p-8 border-indigo-light/50 relative group">
                <button
                  onClick={() => handleRemoveQuestion(q.id)}
                  className="absolute -top-3 -right-3 w-10 h-10 bg-red-50 text-red-500 rounded-xl border border-red-100 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all shadow-lg hover:bg-red-500 hover:text-white"
                >
                  <Trash2 className="w-5 h-5" />
                </button>
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-2xl bg-indigo text-white flex items-center justify-center font-black shadow-lg shadow-indigo/20 shrink-0">
                    {idx + 1}
                  </div>
                  <div className="flex-1 space-y-6">
                    <div>
                      <label className="block text-xs font-black uppercase text-indigo-mid mb-2 tracking-widest">Question Text</label>
                      <textarea
                        rows={3}
                        value={q.text}
                        onChange={(e) => updateQuestion(q.id, 'text', e.target.value)}
                        placeholder="Type your question here..."
                        className="w-full px-5 py-4 bg-indigo-light/10 border-2 border-transparent focus:border-indigo rounded-2xl outline-none font-bold text-indigo transition-all resize-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {q.options.map((opt, optIdx) => (
                        <div key={optIdx} className="relative">
                          <div className={`absolute left-4 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center font-black text-xs transition-all ${q.correct === optIdx ? 'bg-green text-white shadow-lg' : 'bg-indigo-light text-indigo-mid'}`}>
                            {String.fromCharCode(65 + optIdx)}
                          </div>
                          <input
                            type="text"
                            value={opt}
                            onChange={(e) => updateOption(q.id, optIdx, e.target.value)}
                            placeholder={`Option ${optIdx + 1}`}
                            className={`w-full pl-16 pr-12 py-4 bg-indigo-light/10 border-2 rounded-2xl outline-none font-bold text-indigo transition-all ${q.correct === optIdx ? 'border-green' : 'border-transparent focus:border-indigo'}`}
                          />
                          <button
                            onClick={() => updateQuestion(q.id, 'correct', optIdx)}
                            className={`absolute right-4 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full flex items-center justify-center transition-all ${q.correct === optIdx ? 'bg-green text-white' : 'border-2 border-indigo-light text-indigo-light hover:border-indigo hover:text-indigo'}`}
                          >
                            {q.correct === optIdx && <CheckCircle2 className="w-4 h-4" />}
                          </button>
                        </div>
                      ))}
                    </div>
                    <div>
                      <label className="block text-xs font-black uppercase text-indigo-mid mb-2 tracking-widest">AI Solution Explanation</label>
                      <textarea
                        rows={2}
                        value={q.explanation}
                        onChange={(e) => updateQuestion(q.id, 'explanation', e.target.value)}
                        placeholder="Explain the correct answer step-by-step..."
                        className="w-full px-5 py-4 bg-green-50/50 border-2 border-transparent focus:border-green rounded-2xl outline-none font-bold text-indigo transition-all resize-none"
                      />
                    </div>
                  </div>
                </div>
              </Card>
            ))}

            <button
              onClick={handleAddQuestion}
              className="w-full py-8 border-4 border-dashed border-indigo-light rounded-[2rem] text-indigo-mid hover:text-indigo hover:border-indigo hover:bg-indigo-light/20 transition-all flex flex-col items-center justify-center gap-3 font-black uppercase tracking-widest text-xs"
            >
              <Plus className="w-8 h-8" /> Add Another Question
            </button>

            <div className="flex gap-4 pt-8">
              <Button variant="outline" onClick={() => setStep(1)} className="flex-1 h-16 rounded-2xl border-indigo-light font-black uppercase tracking-widest text-xs">Back to Info</Button>
              <Button onClick={handleSubmit} disabled={loading} className="flex-[2] h-16 rounded-2xl shadow-2xl shadow-indigo/20 flex items-center justify-center gap-3 font-black uppercase tracking-widest text-xs">
                {loading ? <Loader2 className="w-6 h-6 animate-spin" /> : <><Save className="w-5 h-5" /> Publish Assessment</>}
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
