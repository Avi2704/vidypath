import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import {
  Plus,
  Search,
  Calendar,
  BookOpen,
  CheckCircle2,
  Clock,
  MoreVertical,
  AlertCircle,
  ChevronRight,
  Filter
} from 'lucide-react'

const MOCK_HOMEWORK = [
  { id: '1', title: 'Exercise 2.2 - Polynomials', subject: 'Maths', dueDate: '2024-03-25', status: 'pending', priority: 'high' },
  { id: '2', title: 'Lab Report: Acid & Bases', subject: 'Science', dueDate: '2024-03-26', status: 'completed', priority: 'medium' },
  { id: '3', title: 'History: French Revolution Notes', subject: 'Social Science', dueDate: '2024-03-24', status: 'overdue', priority: 'high' },
  { id: '4', title: 'English Essay: Environment', subject: 'English', dueDate: '2024-03-28', status: 'pending', priority: 'low' },
]

export default function Homework() {
  const [activeTab, setActiveTab] = useState('all')

  const getStatusColor = (status, dueDate) => {
    if (status === 'completed') return 'bg-green-100 text-green'
    const today = new Date()
    const due = new Date(dueDate)
    if (due < today && status !== 'completed') return 'bg-red-100 text-red-600'
    if (status === 'pending') return 'bg-yellow-100 text-yellow-600'
    return 'bg-indigo-light text-indigo'
  }

  const getStatusLabel = (status, dueDate) => {
    if (status === 'completed') return 'Completed'
    const today = new Date()
    const due = new Date(dueDate)
    if (due < today) return 'Overdue'
    return 'Pending'
  }

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto pb-24 lg:pb-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-indigo mb-2">Homework Tracker</h1>
          <p className="text-indigo-mid opacity-70 font-medium">Never miss a deadline again.</p>
        </div>
        <Button className="w-full md:w-auto flex items-center justify-center gap-2 py-3 px-6 rounded-2xl shadow-lg shadow-indigo/20">
          <Plus className="w-5 h-5" /> Add Homework
        </Button>
      </header>

      {/* Stats Summary */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Tasks', value: 12, icon: BookOpen, color: 'text-blue-500' },
          { label: 'Completed', value: 8, icon: CheckCircle2, color: 'text-green-500' },
          { label: 'Pending', value: 3, icon: Clock, color: 'text-yellow-500' },
          { label: 'Overdue', value: 1, icon: AlertCircle, color: 'text-red-500' },
        ].map((stat, i) => (
          <Card key={i} className="p-4 border-none shadow-sm text-center flex flex-col items-center">
            <stat.icon className={`w-6 h-6 ${stat.color} mb-2`} />
            <p className="text-xl font-extrabold text-indigo">{stat.value}</p>
            <p className="text-[10px] font-bold text-indigo-mid opacity-50 uppercase mt-1">{stat.label}</p>
          </Card>
        ))}
      </div>

      <div className="flex flex-col sm:flex-row gap-4 mb-6">
        <div className="relative flex-1">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-mid opacity-40" />
          <input
            type="text"
            placeholder="Search homework..."
            className="w-full pl-12 pr-4 py-3 bg-white border border-indigo-light rounded-2xl outline-none focus:border-indigo"
          />
        </div>
        <div className="flex bg-indigo-light/30 p-1 rounded-2xl">
          {['all', 'pending', 'completed'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-4 py-2 rounded-xl font-bold text-xs capitalize transition-all ${
                activeTab === tab ? 'bg-white text-indigo shadow-sm' : 'text-indigo-mid opacity-60'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {MOCK_HOMEWORK.filter(h => activeTab === 'all' || h.status === activeTab).map((hw, i) => (
          <motion.div
            key={hw.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className={`p-0 overflow-hidden group hover:border-indigo transition-all ${hw.status === 'completed' ? 'opacity-70' : ''}`}>
               <div className="p-4 flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-xl shrink-0 ${
                    hw.subject === 'Maths' ? 'bg-blue-50 text-blue-500' :
                    hw.subject === 'Science' ? 'bg-green-50 text-green-500' :
                    hw.subject === 'English' ? 'bg-purple-50 text-purple-500' : 'bg-orange-50 text-orange-500'
                  }`}>
                    {hw.subject === 'Maths' ? '📐' : hw.subject === 'Science' ? '🔬' : '📖'}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-[10px] font-black uppercase tracking-widest text-indigo-mid opacity-50">{hw.subject}</span>
                      <span className={`px-2 py-0.5 rounded-full text-[8px] font-black uppercase ${getStatusColor(hw.status, hw.dueDate)}`}>
                        {getStatusLabel(hw.status, hw.dueDate)}
                      </span>
                    </div>
                    <h3 className="font-extrabold text-indigo leading-tight group-hover:text-indigo-mid">{hw.title}</h3>
                    <div className="flex items-center gap-4 mt-2">
                       <span className="flex items-center gap-1.5 text-xs font-bold text-indigo-mid opacity-60">
                         <Calendar className="w-3.5 h-3.5" /> Due {new Date(hw.dueDate).toLocaleDateString('en-IN', { day: 'numeric', month: 'short' })}
                       </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                     <button className={`w-10 h-10 rounded-xl flex items-center justify-center border-2 transition-all ${
                       hw.status === 'completed'
                         ? 'bg-green text-white border-green'
                         : 'border-indigo-light text-indigo-mid hover:border-indigo hover:text-indigo'
                     }`}>
                       <CheckCircle2 className="w-5 h-5" />
                     </button>
                     <button className="p-2 text-indigo-mid opacity-30 hover:opacity-100">
                       <MoreVertical className="w-5 h-5" />
                     </button>
                  </div>
               </div>

               {/* NCERT Helper (Market Gap #5) */}
               {hw.status !== 'completed' && (
                 <div className="bg-indigo-light/20 p-3 px-4 flex items-center justify-between border-t border-indigo-light/50">
                    <p className="text-[10px] font-bold text-indigo-mid flex items-center gap-1.5 uppercase">
                      <BookOpen className="w-3 h-3" /> Related NCERT Solution Found
                    </p>
                    <button className="text-[10px] font-black text-indigo hover:underline flex items-center gap-1">
                      View Helper <ChevronRight className="w-3 h-3" />
                    </button>
                 </div>
               )}
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Empty State */}
      {MOCK_HOMEWORK.length === 0 && (
        <div className="py-20 text-center flex flex-col items-center justify-center opacity-40">
           <div className="w-20 h-20 bg-indigo-light rounded-full flex items-center justify-center mb-6">
             <BookOpen className="w-10 h-10 text-indigo" />
           </div>
           <h3 className="text-xl font-bold text-indigo">No homework found</h3>
           <p className="text-sm font-medium">Add your school assignments to track them here.</p>
        </div>
      )}
    </div>
  )
}
