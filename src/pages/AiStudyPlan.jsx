import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import {
  Sparkles,
  Calendar,
  ChevronRight,
  Download,
  RotateCcw,
  Clock,
  Target,
  Zap,
  CheckCircle2
} from 'lucide-react'
import { useAuthStore } from '../store/authStore'

export default function AiStudyPlan() {
  const { profile } = useAuthStore()
  const [isGenerating, setIsGenerating] = useState(false)

  const mockPlan = [
    { day: 'Monday', tasks: [
      { subject: 'Maths', topic: 'Real Numbers', duration: '45m', type: 'revision' },
      { subject: 'Science', topic: 'Chemical Reactions', duration: '60m', type: 'new' }
    ]},
    { day: 'Tuesday', tasks: [
      { subject: 'English', topic: 'The Triumphant', duration: '30m', type: 'revision' },
      { subject: 'Maths', topic: 'MCQ Practice', duration: '45m', type: 'test' }
    ]},
    { day: 'Wednesday', tasks: [
      { subject: 'Science', topic: 'Lab Simulation', duration: '45m', type: 'practical' },
      { subject: 'Social Science', topic: 'Map Work', duration: '30m', type: 'revision' }
    ]},
  ]

  const handleRegenerate = () => {
    setIsGenerating(true)
    setTimeout(() => setIsGenerating(false), 2000)
  }

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto pb-24 lg:pb-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div>
          <div className="flex items-center gap-2 text-saffron font-bold text-xs uppercase tracking-widest mb-1">
            <Sparkles className="w-4 h-4" /> Personalized for you
          </div>
          <h1 className="text-3xl font-extrabold text-indigo">Your AI Study Plan</h1>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
           <Button variant="outline" className="flex-1 md:flex-none">
             <Download className="w-5 h-5 mr-2" /> Export PDF
           </Button>
           <Button onClick={handleRegenerate} disabled={isGenerating} className="flex-1 md:flex-none shadow-lg shadow-saffron/20 bg-saffron hover:bg-saffron-mid border-none">
             {isGenerating ? <RotateCcw className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5 mr-2" />}
             Regenerate
           </Button>
        </div>
      </header>

      {/* Logic Summary */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
         <Card className="p-6 bg-indigo text-white border-none shadow-xl">
            <Target className="w-8 h-8 text-saffron mb-4" />
            <h3 className="font-bold mb-1">Current Goal</h3>
            <p className="text-xs text-indigo-light opacity-80">Score 90%+ in Board Exams</p>
            <div className="mt-4 h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
               <div className="h-full bg-saffron w-2/3" />
            </div>
         </Card>
         <Card className="p-6">
            <Zap className="w-8 h-8 text-indigo mb-4" />
            <h3 className="font-bold text-indigo mb-1">Adaptive Focus</h3>
            <p className="text-xs text-indigo-mid opacity-60">Prioritizing 3 weak topics in Maths</p>
         </Card>
         <Card className="p-6">
            <Clock className="w-8 h-8 text-indigo mb-4" />
            <h3 className="font-bold text-indigo mb-1">Daily Commitment</h3>
            <p className="text-xs text-indigo-mid opacity-60">2.5 hours per day average</p>
         </Card>
      </div>

      <div className="space-y-8">
         {mockPlan.map((dayPlan, i) => (
           <div key={i}>
              <h3 className="text-xl font-extrabold text-indigo mb-4 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-indigo-mid opacity-30" />
                {dayPlan.day}
              </h3>
              <div className="space-y-4">
                 {dayPlan.tasks.map((task, j) => (
                   <Card key={j} className="p-4 flex items-center gap-4 hover:border-indigo transition-all group">
                      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl ${
                        task.subject === 'Maths' ? 'bg-blue-50 text-blue-500' : 'bg-green-50 text-green-500'
                      }`}>
                         {task.subject === 'Maths' ? '📐' : '🧪'}
                      </div>
                      <div className="flex-1">
                         <div className="flex items-center gap-2 mb-1">
                            <span className="text-[10px] font-black text-indigo-mid opacity-50 uppercase">{task.subject}</span>
                            <span className="px-2 py-0.5 rounded-lg bg-indigo-light text-[8px] font-black text-indigo uppercase">{task.type}</span>
                         </div>
                         <h4 className="font-bold text-indigo leading-tight">{task.topic}</h4>
                      </div>
                      <div className="flex items-center gap-4">
                         <div className="text-right hidden sm:block">
                            <p className="text-sm font-black text-indigo">{task.duration}</p>
                            <p className="text-[10px] font-bold text-indigo-mid opacity-40 uppercase">Duration</p>
                         </div>
                         <button className="w-10 h-10 rounded-xl bg-indigo-light text-indigo hover:bg-indigo hover:text-white transition-all flex items-center justify-center">
                            <CheckCircle2 className="w-5 h-5" />
                         </button>
                      </div>
                   </Card>
                 ))}
              </div>
           </div>
         ))}
      </div>

      <Card className="mt-12 bg-indigo-light/20 p-8 border-2 border-dashed border-indigo-light text-center">
         <p className="text-indigo-mid font-bold mb-4">Plan expires in 4 days. AI will automatically refresh based on your progress.</p>
         <Button variant="outline" className="font-bold text-indigo">Sync with Google Calendar</Button>
      </Card>
    </div>
  )
}
