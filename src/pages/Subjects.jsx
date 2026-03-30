import React from 'react'
import { motion } from 'framer-motion'
import { Card } from '../components/ui/Card'
import { useAuthStore } from '../store/authStore'
import { Book, ChevronRight, Search } from 'lucide-react'
import { Link } from 'react-router-dom'

const SUBJECTS = [
  { id: '1', name: 'Mathematics', icon: '📐', color: 'bg-blue-500', chapters: 12, completed: 4 },
  { id: '2', name: 'Science', icon: '🔬', color: 'bg-green-500', chapters: 15, completed: 2 },
  { id: '3', name: 'English', icon: '📖', color: 'bg-purple-500', chapters: 10, completed: 8 },
  { id: '4', name: 'Social Science', icon: '🌍', color: 'bg-orange-500', chapters: 14, completed: 1 },
  { id: '5', name: 'Hindi', icon: '🇮🇳', color: 'bg-red-500', chapters: 8, completed: 0 },
]

export default function Subjects() {
  const { profile } = useAuthStore()

  return (
    <div className="p-6 space-y-8 max-w-5xl mx-auto pb-24 lg:pb-8">
      <header>
        <h1 className="text-3xl font-extrabold text-indigo mb-2">My Subjects</h1>
        <p className="text-indigo-mid opacity-70 font-medium">Class {profile?.class_standard} • {profile?.board} Syllabus</p>
      </header>

      {/* Search Bar */}
      <div className="relative">
        <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-mid opacity-40" />
        <input
          type="text"
          placeholder="Search for a topic or chapter..."
          className="w-full pl-12 pr-4 py-4 bg-white border border-indigo-light rounded-2xl outline-none focus:border-indigo transition-all shadow-sm"
        />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {SUBJECTS.map((subject, i) => (
          <motion.div
            key={subject.id}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link to={`/subject/${subject.id}`}>
              <Card className="p-0 overflow-hidden hover:shadow-2xl hover:shadow-indigo/10 transition-all border-none group">
                <div className={`p-6 ${subject.color} text-white relative overflow-hidden`}>
                  <div className="relative z-10 flex justify-between items-start">
                    <div className="w-14 h-14 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center text-3xl">
                      {subject.icon}
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-bold uppercase tracking-widest opacity-80">Progress</p>
                      <p className="text-xl font-extrabold">{Math.round((subject.completed / subject.chapters) * 100)}%</p>
                    </div>
                  </div>
                  <div className="mt-8 relative z-10">
                    <h3 className="text-2xl font-extrabold leading-tight">{subject.name}</h3>
                    <p className="text-sm font-medium opacity-80">{subject.chapters} Chapters total</p>
                  </div>
                  <div className="absolute -right-4 -bottom-4 w-32 h-32 bg-white/10 rounded-full blur-2xl group-hover:scale-150 transition-all duration-700" />
                </div>
                <div className="p-4 bg-white flex justify-between items-center">
                  <span className="text-indigo-mid text-xs font-bold uppercase tracking-wider">{subject.completed} Completed</span>
                  <div className="w-8 h-8 rounded-full bg-indigo-light flex items-center justify-center text-indigo group-hover:bg-indigo group-hover:text-white transition-all">
                    <ChevronRight className="w-5 h-5" />
                  </div>
                </div>
                <div className="h-1.5 w-full bg-indigo-light">
                   <div className={`h-full ${subject.color}`} style={{ width: `${(subject.completed / subject.chapters) * 100}%` }} />
                </div>
              </Card>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
