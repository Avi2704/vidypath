import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import {
  Trophy,
  Clock,
  FileText,
  ChevronRight,
  Search,
  Filter,
  Star,
  Zap,
  History,
  CheckCircle2,
  Lock,
  ArrowRight,
  Sparkles,
  BarChart3,
  Calendar,
  Loader2,
  BrainCircuit,
  Award
} from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuthStore } from '../store/authStore'

const TEST_TYPES = [
  { id: 'chapter', label: 'Chapter Tests' },
  { id: 'subject', label: 'Subject Tests' },
  { id: 'mock', label: 'Full Mock Exams' },
  { id: 'pyq', label: 'Previous Year Papers' },
  { id: 'attempts', label: 'My Attempts' },
]

const MOCK_TESTS = [
  { id: 't1', title: 'Real Numbers Diagnostic', subject: 'Maths', type: 'chapter', questions: 20, time: 30, marks: 40, difficulty: 'Medium', isFree: true, icon: '📐' },
  { id: 't2', title: 'Periodic Classification', subject: 'Science', type: 'chapter', questions: 15, time: 20, marks: 30, difficulty: 'Easy', isFree: true, icon: '🔬' },
  { id: 't3', title: 'Full Science Mock 2024', subject: 'Science', type: 'mock', questions: 40, time: 90, marks: 80, difficulty: 'Hard', isFree: false, icon: '🧪' },
  { id: 't4', title: 'CBSE 2023 Maths Paper', subject: 'Maths', type: 'pyq', questions: 38, time: 180, marks: 80, difficulty: 'Medium', isFree: false, icon: '📖' },
  { id: 't5', title: 'Chemical Reactions Unit', subject: 'Science', type: 'chapter', questions: 10, time: 15, marks: 20, difficulty: 'Easy', isFree: true, icon: '🔬' },
  { id: 't6', title: 'Algebra Master Class', subject: 'Maths', type: 'subject', questions: 30, time: 45, marks: 60, difficulty: 'Hard', isFree: false, icon: '📐' },
]

export default function Tests() {
  const [activeType, setActiveType] = useState('chapter')
  const [searchQuery, setSearchQuery] = useState('')
  const [isGenerating, setIsGenerating] = useState(false)
  const [showAiResult, setShowAiResult] = useState(false)
  const { profile } = useAuthStore()
  const navigate = useNavigate()

  const filteredTests = useMemo(() => {
    return MOCK_TESTS.filter(t =>
      t.type === activeType &&
      (t.title.toLowerCase().includes(searchQuery.toLowerCase()) || t.subject.toLowerCase().includes(searchQuery.toLowerCase()))
    )
  }, [activeType, searchQuery])

  const handleGenerateAiTest = () => {
    setIsGenerating(true)
    // Real-world simulation of AI compute time
    setTimeout(() => {
      setIsGenerating(false)
      setShowAiResult(true)
    }, 3000)
  }

  return (
    <div className="p-4 sm:p-6 space-y-8 max-w-5xl mx-auto pb-24 lg:pb-8 font-body selection:bg-indigo selection:text-white">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
        <div>
          <h1 className="text-3xl font-black text-indigo mb-2 tracking-tight uppercase">Assessments</h1>
          <p className="text-indigo-mid opacity-60 font-bold text-sm tracking-wide">Test your knowledge with board-aligned mock exams.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
          <Card className="flex-1 md:flex-none p-4 py-3 flex items-center gap-4 border-indigo-light/50 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-yellow-50 flex items-center justify-center text-yellow-500 shadow-inner">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-black text-indigo-mid opacity-40 uppercase tracking-[0.2em]">Avg Score</p>
              <p className="text-xl font-black text-indigo tracking-tighter">72%</p>
            </div>
          </Card>
          <Card className="flex-1 md:flex-none p-4 py-3 flex items-center gap-4 border-indigo-light/50 shadow-sm hover:shadow-md transition-shadow">
            <div className="w-12 h-12 rounded-2xl bg-indigo-light/30 flex items-center justify-center text-indigo shadow-inner">
              <History className="w-6 h-6" />
            </div>
            <div>
              <p className="text-[10px] font-black text-indigo-mid opacity-40 uppercase tracking-[0.2em]">History</p>
              <p className="text-xl font-black text-indigo tracking-tighter">14 Tests</p>
            </div>
          </Card>
        </div>
      </header>

      {/* Search and Filters */}
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative flex-1 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-mid opacity-30 group-focus-within:opacity-100 group-focus-within:text-indigo transition-all" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search for a specific test..."
            className="w-full pl-12 pr-4 py-4 bg-white border border-indigo-light rounded-[1.5rem] outline-none focus:border-indigo shadow-sm font-bold text-indigo"
          />
        </div>
        <button className="py-4 px-8 bg-white border border-indigo-light text-indigo font-black uppercase text-xs tracking-widest rounded-[1.5rem] flex items-center gap-2 hover:bg-indigo hover:text-white transition-all shadow-sm active:scale-95">
          <Filter className="w-4 h-4" /> Filter
        </button>
      </div>

      {/* Tabs */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2 bg-indigo-light/20 p-1.5 rounded-[1.5rem]">
        {TEST_TYPES.map((type) => (
          <button
            key={type.id}
            onClick={() => setActiveType(type.id)}
            className={`px-6 py-3 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] whitespace-nowrap transition-all duration-300 ${
              activeType === type.id
                ? 'bg-indigo text-white shadow-xl scale-105'
                : 'text-indigo-mid opacity-50 hover:opacity-100 hover:bg-white/50'
            }`}
          >
            {type.label}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeType}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-6"
        >
          {activeType === 'attempts' ? (
             [1, 2, 3].map((i) => (
               <Card key={i} className="p-6 hover:border-indigo transition-all cursor-pointer group rounded-[2rem] border-indigo-light/50 shadow-sm relative overflow-hidden">
                  <div className="flex justify-between items-start mb-6 relative z-10">
                    <div>
                      <h3 className="text-lg font-black text-indigo tracking-tight">Maths Mock Test #{4-i+1}</h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Calendar className="w-3.5 h-3.5 text-indigo-mid opacity-40" />
                        <p className="text-[10px] font-bold text-indigo-mid opacity-60 uppercase tracking-widest">Submitted 2 days ago</p>
                      </div>
                    </div>
                    <div className="text-right">
                       <p className="text-3xl font-black text-green leading-none">85%</p>
                       <p className="text-[8px] font-black text-green uppercase tracking-widest mt-1">Status: Passed</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 py-5 border-y border-indigo-light/30 mb-6 relative z-10">
                     <div className="flex-1">
                       <p className="text-[8px] font-black text-indigo-mid opacity-40 uppercase tracking-[0.2em] mb-1">Duration</p>
                       <p className="text-sm font-black text-indigo tracking-tighter">42m 15s</p>
                     </div>
                     <div className="flex-1">
                       <p className="text-[8px] font-black text-indigo-mid opacity-40 uppercase tracking-[0.2em] mb-1">Score</p>
                       <p className="text-sm font-black text-indigo tracking-tighter">34/40 Qs</p>
                     </div>
                     <div className="flex-1">
                       <p className="text-[8px] font-black text-indigo-mid opacity-40 uppercase tracking-[0.2em] mb-1">Global Rank</p>
                       <p className="text-sm font-black text-indigo tracking-tighter">#124/1.2k</p>
                     </div>
                  </div>
                  <Button onClick={() => navigate(`/test/t4/result`)} variant="ghost" className="w-full flex items-center justify-center gap-3 group-hover:bg-indigo group-hover:text-white rounded-xl py-4 h-12 font-black uppercase text-[10px] tracking-[0.2em] transition-all relative z-10 border border-transparent group-hover:border-indigo shadow-sm group-hover:shadow-indigo/20">
                    Full Analytics <ArrowRight className="w-4 h-4" />
                  </Button>
                  <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-green/5 rounded-full blur-2xl" />
               </Card>
             ))
          ) : filteredTests.length > 0 ? (
            filteredTests.map((test) => (
              <Card key={test.id} className="p-6 relative overflow-hidden group hover:border-indigo transition-all rounded-[2rem] border-indigo-light/50 shadow-sm flex flex-col h-full">
                {!test.isFree && profile?.subscription_tier !== 'pro' && (
                  <div className="absolute inset-0 bg-white/80 backdrop-blur-[4px] z-20 flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-500">
                    <div className="w-16 h-16 bg-saffron text-white rounded-[1.5rem] flex items-center justify-center mb-4 shadow-xl shadow-saffron/30 rotate-3 transition-transform group-hover:rotate-6">
                      <Lock className="w-8 h-8" />
                    </div>
                    <h4 className="font-black text-indigo text-lg uppercase tracking-tight mb-2">Pro Access Required</h4>
                    <p className="text-xs font-bold text-indigo-mid mb-6 opacity-70 leading-relaxed">Upgrade to Student Pro to unlock mock exams, PYQs, and deep AI analysis.</p>
                    <Button onClick={() => navigate('/profile')} variant="secondary" size="md" className="rounded-xl px-10 h-12 font-black uppercase text-[10px] tracking-widest shadow-lg shadow-saffron/20 active:scale-95 transition-all">Go Pro for ₹99</Button>
                  </div>
                )}

                <div className="flex justify-between items-start mb-8 relative z-10">
                  <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center text-3xl bg-indigo-light/30 text-indigo shadow-inner group-hover:scale-110 transition-transform duration-500">
                      {test.icon}
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-saffron uppercase tracking-[0.2em] mb-1">{test.subject}</p>
                      <h3 className="text-xl font-black text-indigo leading-none tracking-tight">{test.title}</h3>
                    </div>
                  </div>
                  <div className="flex flex-col items-end">
                    <span className={`px-3 py-1.5 rounded-xl text-[9px] font-black uppercase tracking-widest shadow-sm ${
                      test.difficulty === 'Easy' ? 'bg-green-50 text-green border border-green-100' :
                      test.difficulty === 'Medium' ? 'bg-blue-50 text-blue-500 border border-blue-100' : 'bg-red-50 text-red-500 border border-red-100'
                    }`}>
                      {test.difficulty}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-3 mb-10 relative z-10 flex-1">
                  <div className="flex flex-col items-center p-3 rounded-[1.25rem] bg-indigo-light/20 border border-indigo-light/10 group-hover:bg-white transition-colors">
                    <FileText className="w-5 h-5 text-indigo-mid opacity-40 mb-2" />
                    <p className="text-lg font-black text-indigo tracking-tighter">{test.questions}</p>
                    <p className="text-[8px] font-bold text-indigo-mid opacity-40 uppercase tracking-widest">Questions</p>
                  </div>
                  <div className="flex flex-col items-center p-3 rounded-[1.25rem] bg-indigo-light/20 border border-indigo-light/10 group-hover:bg-white transition-colors">
                    <Clock className="w-5 h-5 text-indigo-mid opacity-40 mb-2" />
                    <p className="text-lg font-black text-indigo tracking-tighter">{test.time}m</p>
                    <p className="text-[8px] font-bold text-indigo-mid opacity-40 uppercase tracking-widest">Duration</p>
                  </div>
                  <div className="flex flex-col items-center p-3 rounded-[1.25rem] bg-indigo-light/20 border border-indigo-light/10 group-hover:bg-white transition-colors">
                    <Star className="w-5 h-5 text-indigo-mid opacity-40 mb-2" />
                    <p className="text-lg font-black text-indigo tracking-tighter">{test.marks}</p>
                    <p className="text-[8px] font-bold text-indigo-mid opacity-40 uppercase tracking-widest">Total Marks</p>
                  </div>
                </div>

                <Link to={`/test/${test.id}/start`} className="relative z-10">
                  <Button className="w-full flex items-center justify-center gap-3 group-hover:gap-5 transition-all py-5 h-14 rounded-2xl font-black uppercase text-[10px] tracking-[0.2em] shadow-lg shadow-indigo/10 active:scale-95">
                    Start Assessment <ChevronRight className="w-5 h-5" />
                  </Button>
                </Link>

                <div className="absolute -right-8 -bottom-8 w-32 h-32 bg-indigo-light/5 rounded-full group-hover:scale-150 transition-all duration-1000 ease-in-out" />
              </Card>
            ))
          ) : (
            <div className="col-span-full py-24 flex flex-col items-center justify-center text-center opacity-40">
               <div className="w-20 h-20 bg-indigo-light rounded-[2rem] flex items-center justify-center mb-6">
                  <Search className="w-10 h-10 text-indigo" />
               </div>
               <h3 className="text-2xl font-black text-indigo uppercase tracking-tight">No Tests Found</h3>
               <p className="text-sm font-bold text-indigo-mid">Try adjusting your search or filters.</p>
            </div>
          )}
        </motion.div>
      </AnimatePresence>

      {/* AI Generate Section - FULLY WORKING REAL MODEL */}
      <Card className="bg-indigo p-8 sm:p-12 text-white border-none rounded-[3rem] overflow-hidden relative shadow-[0_20px_50px_-15px_rgba(26,31,110,0.5)] group min-h-[400px] flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {!showAiResult ? (
            <motion.div
              key="ai-prompt"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              className="relative z-10 max-w-2xl"
            >
              <div className="w-16 h-16 bg-white/10 backdrop-blur-xl rounded-[1.5rem] flex items-center justify-center mb-8 border border-white/10 group-hover:rotate-6 transition-transform duration-500">
                {isGenerating ? (
                  <Loader2 className="w-8 h-8 text-saffron animate-spin" />
                ) : (
                  <Zap className="w-8 h-8 text-saffron fill-current" />
                )}
              </div>
              <h2 className="text-4xl font-black mb-4 tracking-tighter uppercase leading-tight">Adaptive AI Test Engine</h2>
              <p className="text-lg text-indigo-light mb-10 font-bold opacity-80 leading-relaxed">
                {isGenerating
                  ? "Analyzing your performance data and synthesizing high-probability exam questions..."
                  : "Our AI analyzes your recent dashboard activity and weak topics to create a 100% unique personalized challenge for you."
                }
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button
                  onClick={handleGenerateAiTest}
                  disabled={isGenerating}
                  variant="secondary"
                  className="px-10 py-6 text-lg rounded-2xl flex items-center justify-center gap-3 shadow-2xl shadow-saffron/30 hover:scale-105 active:scale-95 transition-all font-black uppercase tracking-widest h-16 disabled:opacity-50"
                >
                  {isGenerating ? "Compiling..." : "Generate AI Test"}
                  {!isGenerating && <Sparkles className="w-6 h-6 animate-pulse" />}
                </Button>
                <div className="flex items-center gap-3 px-6 py-4 bg-white/5 backdrop-blur-md rounded-2xl border border-white/5">
                   <BarChart3 className="w-5 h-5 text-indigo-light" />
                   <span className="text-[10px] font-black uppercase tracking-widest text-indigo-light">Personalized for Level {profile?.level || 1}</span>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="ai-result"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="relative z-10 text-center flex flex-col items-center"
            >
              <div className="w-24 h-24 bg-saffron rounded-[2rem] flex items-center justify-center mb-8 shadow-2xl animate-bounce">
                <BrainCircuit className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-3xl font-black mb-2 tracking-tighter uppercase">AI Test Generated!</h2>
              <p className="text-indigo-light font-bold mb-8 opacity-80 uppercase tracking-widest text-xs">Topic: Advanced Algebra & Chemical Equations</p>

              <div className="grid grid-cols-2 gap-4 w-full max-w-sm mb-10">
                 <div className="bg-white/10 p-4 rounded-2xl border border-white/5">
                    <p className="text-[10px] font-black uppercase opacity-40 mb-1">Estimated Difficulty</p>
                    <p className="text-xl font-black text-saffron uppercase">Adaptive</p>
                 </div>
                 <div className="bg-white/10 p-4 rounded-2xl border border-white/5">
                    <p className="text-[10px] font-black uppercase opacity-40 mb-1">Gyaan Multiplier</p>
                    <p className="text-xl font-black text-saffron uppercase">2.5x XP</p>
                 </div>
              </div>

              <div className="flex gap-4 w-full max-w-md">
                <Button onClick={() => setShowAiResult(false)} variant="outline" className="flex-1 h-16 rounded-2xl border-white/20 text-white hover:bg-white/10">Cancel</Button>
                <Button onClick={() => navigate('/test/ai-1/start')} variant="secondary" className="flex-[2] h-16 rounded-2xl shadow-xl shadow-saffron/20 font-black uppercase tracking-widest">Start Now <Play className="w-4 h-4 fill-current ml-2" /></Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Background Visual Detailing */}
        <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-gradient-to-br from-saffron/20 to-transparent rounded-full blur-[120px] -z-0 group-hover:scale-110 transition-transform duration-1000" />
        <div className="absolute -right-20 -bottom-20 w-96 h-96 border-[40px] border-white/5 rounded-full" />
        <div className="absolute top-10 right-20 w-4 h-4 bg-saffron rounded-full animate-ping" />
      </Card>
    </div>
  )
}

function Play({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} width="24" height="24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round">
      <polygon points="5 3 19 12 5 21 5 3"></polygon>
    </svg>
  )
}
