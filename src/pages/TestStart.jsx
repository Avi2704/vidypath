import React from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion } from 'framer-motion'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import {
  ArrowLeft,
  Clock,
  FileText,
  AlertCircle,
  CheckCircle2,
  Play,
  Info
} from 'lucide-react'

export default function TestStart() {
  const { id } = useParams()
  const navigate = useNavigate()

  // Mock test details (in production, fetch from DB using id)
  const test = {
    title: 'Maths Mock Test #4',
    subject: 'Mathematics',
    questions: 40,
    time: 90,
    marks: 80,
    instructions: [
      'This test contains 40 Multiple Choice Questions (MCQs).',
      'Total duration is 90 minutes. The timer will start as soon as you begin.',
      'Each question carries 2 marks. There is no negative marking.',
      'Do not refresh the page or switch tabs during the test.',
      'The test will automatically submit when the timer runs out.'
    ]
  }

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto pb-24 lg:pb-8">
      <Link to="/tests" className="inline-flex items-center gap-2 text-indigo font-bold mb-8 hover:-translate-x-1 transition-all">
        <ArrowLeft className="w-5 h-5" />
        Back to Tests
      </Link>

      <Card className="p-0 overflow-hidden border-none shadow-2xl">
        <div className="bg-indigo p-8 sm:p-12 text-white text-center relative overflow-hidden">
          <div className="relative z-10">
            <span className="bg-white/20 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 inline-block">
              {test.subject}
            </span>
            <h1 className="text-3xl sm:text-4xl font-extrabold mb-8">{test.title}</h1>

            <div className="flex flex-wrap justify-center gap-6 sm:gap-12">
               <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-2">
                     <FileText className="w-6 h-6 text-saffron" />
                  </div>
                  <p className="text-xl font-bold">{test.questions}</p>
                  <p className="text-[10px] font-bold opacity-60 uppercase">Questions</p>
               </div>
               <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-2">
                     <Clock className="w-6 h-6 text-saffron" />
                  </div>
                  <p className="text-xl font-bold">{test.time}m</p>
                  <p className="text-[10px] font-bold opacity-60 uppercase">Minutes</p>
               </div>
               <div className="flex flex-col items-center">
                  <div className="w-12 h-12 bg-white/10 rounded-2xl flex items-center justify-center mb-2">
                     <CheckCircle2 className="w-6 h-6 text-saffron" />
                  </div>
                  <p className="text-xl font-bold">{test.marks}</p>
                  <p className="text-[10px] font-bold opacity-60 uppercase">Total Marks</p>
               </div>
            </div>
          </div>
          <div className="absolute top-0 right-0 w-64 h-64 bg-saffron/20 rounded-full blur-[100px] -mr-32 -mt-32" />
        </div>

        <div className="p-8 sm:p-12 bg-white">
          <h3 className="text-xl font-extrabold text-indigo mb-6 flex items-center gap-2">
            <Info className="w-5 h-5" /> Instructions
          </h3>
          <ul className="space-y-4 mb-10">
            {test.instructions.map((ins, i) => (
              <li key={i} className="flex gap-4 items-start">
                <div className="w-6 h-6 rounded-full bg-indigo-light flex items-center justify-center shrink-0 text-indigo font-bold text-xs">
                  {i + 1}
                </div>
                <p className="text-indigo-mid text-sm font-medium leading-relaxed">{ins}</p>
              </li>
            ))}
          </ul>

          <Card className="bg-red-50 border-red-100 p-4 mb-10 flex items-start gap-3">
             <AlertCircle className="w-5 h-5 text-red-500 shrink-0" />
             <p className="text-xs font-bold text-red-700 leading-relaxed">
               By starting the test, you agree to follow the platform's anti-cheat policy. Any suspicious activity will be flagged to your teachers/parents.
             </p>
          </Card>

          <Button
            onClick={() => navigate(`/test/${id}/attempt`)}
            className="w-full py-5 text-xl rounded-2xl flex items-center justify-center gap-3 shadow-xl shadow-indigo/20"
          >
            Start Test Now <Play className="w-5 h-5 fill-current" />
          </Button>
        </div>
      </Card>
    </div>
  )
}
