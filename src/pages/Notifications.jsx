import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import {
  Bell,
  CheckCircle2,
  Clock,
  Trophy,
  MessageSquare,
  Target,
  MoreVertical,
  X,
  Trash2
} from 'lucide-react'

const MOCK_NOTIFICATIONS = [
  { id: '1', type: 'achievement', title: 'New Badge Unlocked!', body: 'You earned the "7-Day Warrior" badge for consistent study.', time: '2 mins ago', read: false },
  { id: '2', type: 'reminder', title: 'Homework Due Soon', body: 'Your Maths homework is due in 24 hours. Don\'t forget to complete it!', time: '1 hour ago', read: false },
  { id: '3', type: 'result', title: 'Test Result Published', body: 'You scored 85% in your Science Chapter 2 test. Great job!', time: '3 hours ago', read: true },
  { id: '4', type: 'group', title: 'New Message in Maths Warriors', body: 'Priya Sharma: "Anyone solved the 3rd question in Exercise 2.2?"', time: '5 hours ago', read: true },
]

export default function Notifications() {
  const [activeTab, setActiveTab] = useState('all')

  const getIcon = (type) => {
    switch (type) {
      case 'achievement': return <Trophy className="w-5 h-5 text-yellow-500" />
      case 'reminder': return <Clock className="w-5 h-5 text-indigo" />
      case 'result': return <Target className="w-5 h-5 text-green" />
      case 'group': return <MessageSquare className="w-5 h-5 text-saffron" />
      default: return <Bell className="w-5 h-5 text-indigo" />
    }
  }

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto pb-24 lg:pb-8">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-extrabold text-indigo mb-1">Notifications</h1>
          <p className="text-indigo-mid opacity-70 font-medium">Stay updated with your progress.</p>
        </div>
        <div className="flex gap-2">
           <Button variant="outline" size="sm" className="hidden sm:flex items-center gap-2">
             <CheckCircle2 className="w-4 h-4" /> Mark all read
           </Button>
           <Button variant="ghost" size="sm" className="text-red-500 hover:bg-red-50">
             <Trash2 className="w-4 h-4" /> Clear All
           </Button>
        </div>
      </header>

      <div className="flex gap-2 bg-indigo-light/30 p-1 rounded-2xl mb-6">
        {['all', 'unread', 'mentions'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`flex-1 py-2 rounded-xl font-bold text-xs capitalize transition-all ${
              activeTab === tab ? 'bg-white text-indigo shadow-sm' : 'text-indigo-mid opacity-60'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="space-y-4">
        {MOCK_NOTIFICATIONS.filter(n => activeTab === 'all' || (activeTab === 'unread' && !n.read)).map((n, i) => (
          <motion.div
            key={n.id}
            initial={{ opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Card className={`p-4 hover:border-indigo transition-all cursor-pointer relative ${!n.read ? 'border-l-4 border-l-indigo' : ''}`}>
               <div className="flex gap-4">
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${!n.read ? 'bg-indigo-light' : 'bg-gray-50 opacity-50'}`}>
                    {getIcon(n.type)}
                  </div>
                  <div className="flex-1 pr-8">
                     <div className="flex justify-between items-start mb-1">
                        <h3 className={`text-sm font-bold ${!n.read ? 'text-indigo' : 'text-indigo-mid opacity-70'}`}>{n.title}</h3>
                        <span className="text-[10px] font-bold text-indigo-mid opacity-40">{n.time}</span>
                     </div>
                     <p className="text-xs text-indigo-mid opacity-70 leading-relaxed line-clamp-2">{n.body}</p>
                  </div>
                  <button className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-indigo-mid opacity-30 hover:opacity-100 transition-all">
                    <MoreVertical className="w-5 h-5" />
                  </button>
               </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {MOCK_NOTIFICATIONS.length === 0 && (
        <div className="py-20 text-center flex flex-col items-center justify-center opacity-40">
           <div className="w-20 h-20 bg-indigo-light rounded-full flex items-center justify-center mb-6">
             <Bell className="w-10 h-10 text-indigo" />
           </div>
           <h3 className="text-xl font-bold text-indigo">No notifications yet</h3>
           <p className="text-sm font-medium">We'll notify you about your academic journey.</p>
        </div>
      )}
    </div>
  )
}
