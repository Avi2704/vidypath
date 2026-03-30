import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import {
  Calendar as CalendarIcon,
  ChevronLeft,
  ChevronRight,
  Plus,
  Clock,
  BookOpen,
  CheckCircle2,
  AlertCircle,
  Settings as SettingsIcon,
  Download,
  Sparkles
} from 'lucide-react'

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun']
const MONTHS = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']

const MOCK_PLAN = [
  { day: 25, subject: 'Maths', topic: 'Polynomials Revision', time: '45 min', type: 'revision' },
  { day: 25, subject: 'Science', topic: 'Chemical Equations', time: '60 min', type: 'new' },
  { day: 26, subject: 'English', topic: 'Letter Writing', time: '30 min', type: 'practice' },
  { day: 27, subject: 'Maths', topic: 'Practice Test 1', time: '90 min', type: 'test' },
]

export default function Planner() {
  const [currentMonth, setCurrentMonth] = useState(2) // March
  const [currentYear] = useState(2024)

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto pb-24 lg:pb-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-indigo mb-2">Smart Exam Planner</h1>
          <p className="text-indigo-mid opacity-70 font-medium">AI-generated revision schedule for your upcoming exams.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
           <Button variant="outline" className="flex-1 md:flex-none py-3 px-6 rounded-2xl flex items-center justify-center gap-2">
             <Download className="w-5 h-5" /> Export PDF
           </Button>
           <Button className="flex-1 md:flex-none py-3 px-6 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-indigo/20">
             <Plus className="w-5 h-5" /> Add Exam
           </Button>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Calendar View */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
             <div className="flex justify-between items-center mb-8">
                <h3 className="text-xl font-extrabold text-indigo">{MONTHS[currentMonth]} {currentYear}</h3>
                <div className="flex gap-2">
                   <button className="p-2 hover:bg-indigo-light rounded-xl transition-all text-indigo-mid">
                      <ChevronLeft className="w-5 h-5" />
                   </button>
                   <button className="p-2 hover:bg-indigo-light rounded-xl transition-all text-indigo-mid">
                      <ChevronRight className="w-5 h-5" />
                   </button>
                </div>
             </div>

             <div className="grid grid-cols-7 gap-2 mb-4">
                {DAYS.map(day => (
                  <div key={day} className="text-center text-[10px] font-black text-indigo-mid opacity-40 uppercase tracking-widest">
                    {day}
                  </div>
                ))}
             </div>

             <div className="grid grid-cols-7 gap-2">
                {Array.from({ length: 31 }).map((_, i) => {
                  const day = i + 1
                  const hasPlan = MOCK_PLAN.some(p => p.day === day)
                  const isToday = day === 25

                  return (
                    <div
                      key={i}
                      className={`aspect-square rounded-xl flex flex-col items-center justify-center relative cursor-pointer transition-all border-2 ${
                        isToday ? 'bg-indigo text-white border-indigo shadow-lg' :
                        hasPlan ? 'bg-indigo-light/20 border-indigo-light text-indigo hover:border-indigo' :
                        'bg-white border-transparent text-indigo-mid hover:bg-indigo-light/10'
                      }`}
                    >
                      <span className={`text-sm font-bold ${isToday ? '' : 'opacity-80'}`}>{day}</span>
                      {hasPlan && !isToday && <div className="w-1.5 h-1.5 bg-saffron rounded-full mt-1" />}
                    </div>
                  )
                })}
             </div>
          </Card>

          <Card className="p-6 bg-saffron/5 border-saffron/20 border-2">
             <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-saffron text-white rounded-2xl flex items-center justify-center shadow-lg shadow-saffron/20">
                   <AlertCircle className="w-6 h-6" />
                </div>
                <div>
                   <h4 className="font-extrabold text-indigo">Maths Unit Test in 5 Days</h4>
                   <p className="text-sm text-indigo-mid opacity-80">You have 4 chapters left to revise. Focus on 'Trigonometry' today.</p>
                </div>
             </div>
          </Card>
        </div>

        {/* Right: Today's Schedule */}
        <div className="lg:col-span-1 space-y-6">
          <Card className="p-6 h-full flex flex-col">
             <div className="flex justify-between items-center mb-6">
                <h3 className="font-extrabold text-indigo">Tasks for Today</h3>
                <span className="text-[10px] font-black text-saffron uppercase tracking-widest bg-saffron/10 px-2 py-1 rounded-lg">
                   4 Tasks
                </span>
             </div>

             <div className="space-y-4 flex-1">
                {MOCK_PLAN.filter(p => p.day === 25).map((task, i) => (
                  <div key={i} className="group relative">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-indigo-light group-hover:bg-saffron transition-all rounded-full" />
                    <div className="pl-4 py-2">
                       <div className="flex justify-between items-start mb-1">
                          <p className="text-[10px] font-black text-indigo-mid opacity-50 uppercase">{task.subject}</p>
                          <span className="flex items-center gap-1 text-[10px] font-bold text-indigo-mid opacity-50">
                             <Clock className="w-3 h-3" /> {task.time}
                          </span>
                       </div>
                       <h4 className="font-bold text-indigo leading-tight">{task.topic}</h4>
                    </div>
                    <button className="absolute right-0 top-1/2 -translate-y-1/2 p-2 text-indigo-light hover:text-green transition-all">
                       <CheckCircle2 className="w-5 h-5" />
                    </button>
                  </div>
                ))}
             </div>

             <div className="mt-8 pt-8 border-t border-indigo-light">
                <Card className="bg-indigo text-white p-4 border-none shadow-lg shadow-indigo/20 overflow-hidden relative">
                   <div className="relative z-10">
                      <p className="text-[10px] font-black opacity-50 uppercase tracking-widest mb-2">AI Optimization</p>
                      <h4 className="font-bold text-sm mb-4">Adjust plan based on my progress?</h4>
                      <Button variant="secondary" size="sm" className="w-full flex items-center justify-center gap-2">
                         <Sparkles className="w-3.5 h-3.5" /> Recalculate Plan
                      </Button>
                   </div>
                   <div className="absolute -right-6 -bottom-6 w-24 h-24 bg-white/5 rounded-full blur-xl" />
                </Card>
             </div>
          </Card>
        </div>
      </div>
    </div>
  )
}
