import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import {
  Users,
  Plus,
  Search,
  Lock,
  Globe,
  MessageSquare,
  ChevronRight,
  Star,
  Zap,
  ShieldCheck
} from 'lucide-react'
import { Link } from 'react-router-dom'

const MOCK_GROUPS = [
  { id: '1', name: 'Maths Warriors', members: 12, subject: 'Maths', type: 'public', description: 'Daily challenge group for Algebra and Geometry.' },
  { id: '2', name: 'Science Wizards', members: 8, subject: 'Science', type: 'public', description: 'Discussing class 10 boards preparation.' },
  { id: '3', name: 'Unit Test Prep', members: 4, subject: 'Social Science', type: 'private', description: 'Strict study group for upcoming unit tests.' },
  { id: '4', name: 'English Literature', members: 15, subject: 'English', type: 'public', description: 'Exploring poems and drama.' },
]

export default function StudyGroups() {
  const [activeTab, setActiveTab] = useState('my')

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto pb-24 lg:pb-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-indigo mb-2">Study Groups</h1>
          <p className="text-indigo-mid opacity-70 font-medium">Learn better with your peers. Join or create a group.</p>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
           <Button variant="outline" className="flex-1 md:flex-none py-3 px-6 rounded-2xl flex items-center justify-center gap-2">
             <Plus className="w-5 h-5" /> Join Code
           </Button>
           <Button className="flex-1 md:flex-none py-3 px-6 rounded-2xl flex items-center justify-center gap-2 shadow-lg shadow-indigo/20">
             <Users className="w-5 h-5" /> Create Group
           </Button>
        </div>
      </header>

      {/* Tabs */}
      <div className="flex bg-indigo-light/30 p-1 rounded-2xl mb-8 max-w-sm">
        {['my', 'discover'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2.5 rounded-xl font-bold text-sm capitalize transition-all ${
              activeTab === tab ? 'bg-white text-indigo shadow-md' : 'text-indigo-mid opacity-60'
            }`}
          >
            {tab === 'my' ? 'My Groups' : 'Discover'}
          </button>
        ))}
      </div>

      {activeTab === 'discover' && (
        <div className="relative mb-8">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-mid opacity-40" />
          <input
            type="text"
            placeholder="Search by subject or name..."
            className="w-full pl-12 pr-4 py-4 bg-white border border-indigo-light rounded-2xl outline-none focus:border-indigo shadow-sm"
          />
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <AnimatePresence mode="wait">
          {(activeTab === 'my' ? MOCK_GROUPS.slice(0, 2) : MOCK_GROUPS).map((group, i) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ delay: i * 0.05 }}
            >
              <Link to={`/group/${group.id}`}>
                <Card className="p-6 hover:border-indigo transition-all cursor-pointer group flex flex-col h-full relative overflow-hidden">
                   <div className="flex justify-between items-start mb-4">
                      <div className="flex items-center gap-3">
                         <div className="w-12 h-12 rounded-2xl bg-indigo-light flex items-center justify-center text-xl shadow-inner">
                            {group.subject === 'Maths' ? '📐' : group.subject === 'Science' ? '🧪' : group.subject === 'English' ? '📖' : '🌍'}
                         </div>
                         <div>
                            <div className="flex items-center gap-2">
                               <h3 className="font-extrabold text-indigo">{group.name}</h3>
                               {group.type === 'private' ? <Lock className="w-3 h-3 text-indigo-mid opacity-40" /> : <Globe className="w-3 h-3 text-indigo-mid opacity-40" />}
                            </div>
                            <p className="text-[10px] font-bold text-indigo-mid opacity-50 uppercase tracking-widest">{group.subject}</p>
                         </div>
                      </div>
                      <div className="text-right">
                         <span className="flex items-center gap-1 text-[10px] font-bold text-indigo-mid opacity-50">
                            <Users className="w-3 h-3" /> {group.members}/20
                         </span>
                      </div>
                   </div>

                   <p className="text-sm text-indigo-mid opacity-70 mb-8 flex-1 leading-relaxed">
                      {group.description}
                   </p>

                   <div className="flex items-center justify-between pt-4 border-t border-indigo-light/50">
                      <div className="flex -space-x-3">
                         {[1, 2, 3, 4].map(j => (
                           <div key={j} className="w-8 h-8 rounded-full border-2 border-white bg-indigo-light flex items-center justify-center text-[10px] font-bold text-indigo">
                              {String.fromCharCode(64 + j)}
                           </div>
                         ))}
                         <div className="w-8 h-8 rounded-full border-2 border-white bg-indigo text-white flex items-center justify-center text-[8px] font-bold">
                            +8
                         </div>
                      </div>
                      <div className="flex items-center gap-2 text-indigo-mid text-xs font-bold group-hover:text-indigo transition-all">
                         {activeTab === 'my' ? 'Open Chat' : 'Join Group'} <ChevronRight className="w-4 h-4" />
                      </div>
                   </div>

                   {/* AI Moderated Badge (Market Gap #6) */}
                   <div className="absolute top-0 right-0 p-1 px-3 bg-green-50 text-green rounded-bl-xl text-[8px] font-black uppercase tracking-tighter flex items-center gap-1">
                      <ShieldCheck className="w-3 h-3" /> AI Moderated
                   </div>
                </Card>
              </Link>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Gamification CTA */}
      <Card className="mt-12 p-8 bg-gradient-to-br from-indigo to-indigo-mid text-white border-none overflow-hidden relative">
         <div className="relative z-10 max-w-xl">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-md rounded-2xl flex items-center justify-center mb-6">
               <Zap className="w-6 h-6 text-saffron" />
            </div>
            <h2 className="text-3xl font-extrabold mb-2">Host a Group Quiz</h2>
            <p className="text-indigo-light opacity-90 mb-8">
               Create a real-time battle for your group members. Top 3 scorers win extra Gyaan Points!
            </p>
            <Button variant="secondary" className="px-8 py-4 text-lg rounded-2xl shadow-xl shadow-saffron/20">
               Start Quiz Now
            </Button>
         </div>
         <div className="absolute right-0 top-0 w-64 h-64 bg-saffron/10 rounded-full -mr-20 -mt-20 blur-3xl" />
         <div className="absolute left-1/2 bottom-0 w-96 h-96 bg-white/5 rounded-full -mb-40 blur-3xl" />
      </Card>
    </div>
  )
}
