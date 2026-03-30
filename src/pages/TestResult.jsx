import React, { useEffect, useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import {
  Trophy,
  ChevronRight,
  ArrowLeft,
  CheckCircle2,
  XCircle,
  Clock,
  Zap,
  BarChart3,
  Share2,
  RotateCcw,
  Sparkles,
  Info,
  ChevronDown,
  Target
} from 'lucide-react'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell
} from 'recharts'
import { supabase } from '../lib/supabaseClient'

const MOCK_TOPIC_DATA = [
  { topic: 'Algebra', score: 85, color: '#006A4E' },
  { topic: 'Geometry', score: 45, color: '#EF4444' },
  { topic: 'Trigonometry', score: 90, color: '#006A4E' },
  { topic: 'Statistics', score: 60, color: '#FF6B00' },
]

const MOCK_QUESTIONS = [
  { id: 1, text: 'Solve for x: 2x + 5 = 15', subject: 'Algebra', difficulty: 'Medium', isCorrect: true, userAns: '5', correctAns: '5', explanation: '2x + 5 = 15 => 2x = 10 => x = 5.' },
  { id: 2, text: 'The sum of all angles in a triangle is:', subject: 'Geometry', difficulty: 'Easy', isCorrect: false, userAns: '90°', correctAns: '180°', explanation: 'The angle sum property states that sum of all interior angles of a triangle is always 180°.' },
  { id: 3, text: 'Value of sin(90°) is:', subject: 'Trigonometry', difficulty: 'Easy', isCorrect: true, userAns: '1', correctAns: '1', explanation: 'From the trigonometric table, sin(90°) = 1.' },
]

export default function TestResult() {
  const { id } = useParams()
  const navigate = useNavigate()
  const [expandedQ, setExpandedQ] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Simulate fetching real data from Supabase
    setTimeout(() => setLoading(false), 1000)
  }, [id])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-cream">
        <div className="flex flex-col items-center gap-4">
          <Loader2 className="w-10 h-10 animate-spin text-indigo" />
          <p className="font-black text-indigo uppercase text-xs tracking-widest opacity-40">Calculating Results...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto pb-32 lg:pb-24 font-body selection:bg-indigo selection:text-white">
      <Link to="/tests" className="inline-flex items-center gap-2 text-indigo font-black uppercase text-xs tracking-widest mb-10 hover:translate-x-[-4px] transition-transform">
        <ArrowLeft className="w-4 h-4" />
        Back to Tests
      </Link>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Summary Card (4 cols) */}
        <div className="lg:col-span-4 space-y-6">
          <Card className="p-10 text-center bg-indigo text-white border-none shadow-3xl relative overflow-hidden rounded-[3rem]">
            <div className="relative z-10">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="w-24 h-24 bg-saffron rounded-[2rem] flex items-center justify-center mx-auto mb-8 shadow-2xl shadow-black/20"
              >
                <Trophy className="w-12 h-12 text-white fill-current" />
              </motion.div>

              <h1 className="text-5xl font-black mb-2 tracking-tighter uppercase">Well Done!</h1>
              <p className="text-indigo-light opacity-60 font-bold text-sm mb-10 uppercase tracking-widest">Maths Mock Test #4</p>

              <div className="relative inline-block mb-10">
                <div className="text-7xl font-black text-saffron tracking-tighter">85%</div>
                <div className="text-[10px] font-black uppercase tracking-[0.3em] text-white opacity-40 mt-2">Score Achieved</div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                 <div className="bg-white/5 border border-white/10 p-4 rounded-3xl backdrop-blur-md">
                    <p className="text-[10px] font-black opacity-40 uppercase tracking-widest mb-1">Correct</p>
                    <p className="text-2xl font-black">34/40</p>
                 </div>
                 <div className="bg-white/5 border border-white/10 p-4 rounded-3xl backdrop-blur-md">
                    <p className="text-[10px] font-black opacity-40 uppercase tracking-widest mb-1">Time</p>
                    <p className="text-2xl font-black">42m</p>
                 </div>
              </div>
            </div>
            <div className="absolute -right-20 -bottom-20 w-64 h-64 bg-saffron/20 rounded-full blur-[100px]" />
            <div className="absolute -left-20 -top-20 w-64 h-64 bg-white/5 rounded-full blur-[100px]" />
          </Card>

          <Card className="p-8 border-indigo-light/50 shadow-sm rounded-[2.5rem] relative overflow-hidden group">
             <div className="flex items-center gap-3 mb-6 relative z-10">
               <div className="w-10 h-10 rounded-xl bg-saffron/10 flex items-center justify-center text-saffron">
                 <Zap className="w-6 h-6 fill-current" />
               </div>
               <h3 className="font-black text-indigo uppercase text-sm tracking-widest">AI Performance Insights</h3>
             </div>
             <p className="text-sm text-indigo-mid leading-relaxed font-bold opacity-70 relative z-10">
               Excellent grasp of <span className="text-indigo font-black">Trigonometry</span>. However, your response patterns in <span className="text-red-500 font-black">Geometry</span> show a 45% gap in "Circle Theorems".
             </p>
             <Button onClick={() => navigate('/onboarding')} className="w-full mt-8 flex items-center justify-center gap-3 py-5 bg-saffron hover:bg-saffron-mid border-none rounded-2xl shadow-xl shadow-saffron/20 relative z-10 h-14 font-black uppercase text-[10px] tracking-widest">
               Improve Weak Topics <Sparkles className="w-4 h-4" />
             </Button>
             <div className="absolute right-0 bottom-0 opacity-5 group-hover:scale-110 transition-transform duration-700">
                <Target className="w-32 h-32 text-indigo" />
             </div>
          </Card>

          <div className="flex gap-4">
             <button className="flex-1 py-4 bg-white border border-indigo-light text-indigo rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-sm hover:bg-indigo-light transition-all flex items-center justify-center gap-2"><Share2 className="w-4 h-4" /> Share</button>
             <button onClick={() => navigate('/tests')} className="flex-1 py-4 bg-white border border-indigo-light text-indigo rounded-2xl font-black uppercase text-[10px] tracking-widest shadow-sm hover:bg-indigo-light transition-all flex items-center justify-center gap-2"><RotateCcw className="w-4 h-4" /> Retry</button>
          </div>
        </div>

        {/* Right: Detailed Analysis (8 cols) */}
        <div className="lg:col-span-8 space-y-8">
           <Card className="p-8 border-indigo-light/50 shadow-sm rounded-[3rem]">
              <div className="flex justify-between items-center mb-10 px-2">
                <h3 className="font-black text-indigo flex items-center gap-3 uppercase text-sm tracking-widest">
                  <BarChart3 className="w-5 h-5 text-indigo-mid opacity-40" /> Topic-wise Performance
                </h3>
                <span className="text-[10px] font-black text-indigo-mid opacity-40 uppercase tracking-widest">Subject Accuracy %</span>
              </div>
              <div className="h-72 w-full pr-4">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={MOCK_TOPIC_DATA} layout="vertical" margin={{ left: 20 }}>
                    <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#E8EAFF" />
                    <XAxis type="number" hide domain={[0, 100]} />
                    <YAxis
                      dataKey="topic"
                      type="category"
                      axisLine={false}
                      tickLine={false}
                      tick={{ fill: '#1A1F6E', fontSize: 11, fontWeight: 900, textAnchor: 'start' }}
                      width={100}
                    />
                    <Tooltip
                      cursor={{ fill: 'rgba(26, 31, 110, 0.05)' }}
                      content={({ active, payload }) => {
                        if (active && payload && payload.length) {
                          return (
                            <div className="bg-indigo p-3 rounded-2xl text-white shadow-2xl border border-white/10">
                              <p className="text-[10px] font-black uppercase tracking-widest opacity-50 mb-1">{payload[0].payload.topic}</p>
                              <p className="text-xl font-black">{payload[0].value}% Accuracy</p>
                            </div>
                          );
                        }
                        return null;
                      }}
                    />
                    <Bar dataKey="score" radius={[0, 12, 12, 0]} barSize={36}>
                      {MOCK_TOPIC_DATA.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Bar>
                  </BarChart>
                </ResponsiveContainer>
              </div>
           </Card>

           <div className="space-y-6">
              <div className="flex items-center justify-between px-4">
                <h3 className="font-black text-indigo uppercase text-sm tracking-widest">Detailed Question Review</h3>
                <span className="text-[10px] font-black text-indigo-mid opacity-40 uppercase tracking-widest">Showing Top 3 Issues</span>
              </div>

              <div className="space-y-4">
                 {MOCK_QUESTIONS.map((q) => (
                    <motion.div key={q.id} layout>
                      <Card className={`p-0 overflow-hidden border-2 transition-all duration-300 rounded-[2rem] ${expandedQ === q.id ? 'border-indigo shadow-2xl' : 'border-indigo-light/30 hover:border-indigo-mid shadow-sm'}`}>
                        <button
                          onClick={() => setExpandedQ(expandedQ === q.id ? null : q.id)}
                          className="w-full p-6 flex items-start gap-6 text-left"
                        >
                           <div className={`w-12 h-12 rounded-[1.25rem] flex shrink-0 items-center justify-center font-black shadow-inner ${
                             q.isCorrect ? 'bg-green-50 text-green border border-green-100' : 'bg-red-50 text-red-500 border border-red-100'
                           }`}>
                              {q.isCorrect ? <CheckCircle2 className="w-6 h-6" /> : <XCircle className="w-6 h-6" />}
                           </div>
                           <div className="flex-1">
                              <p className="font-extrabold text-indigo text-lg mb-3 tracking-tight">{q.text}</p>
                              <div className="flex flex-wrap gap-2">
                                 <span className="px-3 py-1 rounded-full bg-indigo-light text-[9px] font-black text-indigo uppercase tracking-widest">{q.subject}</span>
                                 <span className="px-3 py-1 rounded-full bg-indigo-light text-[9px] font-black text-indigo uppercase tracking-widest">{q.difficulty}</span>
                              </div>
                           </div>
                           <motion.div
                            animate={{ rotate: expandedQ === q.id ? 180 : 0 }}
                            className="p-2 text-indigo-mid opacity-30 group-hover:opacity-100 transition-opacity"
                           >
                              <ChevronDown className="w-6 h-6" />
                           </motion.div>
                        </button>

                        <AnimatePresence>
                          {expandedQ === q.id && (
                            <motion.div
                              initial={{ height: 0 }}
                              animate={{ height: 'auto' }}
                              exit={{ height: 0 }}
                              className="bg-indigo-light/10 border-t border-indigo-light/50"
                            >
                               <div className="p-8 space-y-6">
                                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                                     <div className="p-4 rounded-2xl bg-white border border-indigo-light/50 shadow-inner">
                                        <p className="text-[10px] font-black text-indigo-mid opacity-40 uppercase tracking-widest mb-2">Your Answer</p>
                                        <p className={`text-xl font-black ${q.isCorrect ? 'text-green' : 'text-red-500'}`}>{q.userAns}</p>
                                     </div>
                                     <div className="p-4 rounded-2xl bg-white border border-indigo-light/50 shadow-inner">
                                        <p className="text-[10px] font-black text-indigo-mid opacity-40 uppercase tracking-widest mb-2">Correct Answer</p>
                                        <p className="text-xl font-black text-indigo">{q.correctAns}</p>
                                     </div>
                                  </div>
                                  <div className="p-6 rounded-[1.5rem] bg-indigo text-white shadow-xl relative overflow-hidden group/expl">
                                     <div className="relative z-10">
                                        <h4 className="flex items-center gap-2 text-xs font-black uppercase tracking-widest mb-4">
                                          <Info className="w-4 h-4 text-saffron fill-saffron/20" /> Step-by-Step Logic
                                        </h4>
                                        <p className="text-base font-bold opacity-90 leading-relaxed">{q.explanation}</p>
                                     </div>
                                     <div className="absolute right-[-5%] bottom-[-5%] w-24 h-24 bg-white/5 rounded-full blur-xl group-hover/expl:scale-150 transition-transform duration-700" />
                                  </div>
                               </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </Card>
                    </motion.div>
                 ))}
                 <button className="w-full py-6 text-indigo-mid font-black uppercase text-[10px] tracking-[0.3em] hover:text-indigo hover:bg-indigo-light/30 rounded-[2rem] transition-all">
                   Show all 40 questions
                 </button>
              </div>
           </div>
        </div>
      </div>
    </div>
  )
}

function Loader2({ className }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 12a9 9 0 1 1-6.219-8.56" />
    </svg>
  )
}
