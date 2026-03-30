import React from 'react'
import { motion } from 'framer-motion'
import { Link, useNavigate } from 'react-router-dom'
import { Card } from '../components/ui/Card'
import { useAuthStore } from '../store/authStore'
import { Flame, Target, Trophy, BookOpen, Clock, ChevronRight, MessageSquare, PlayCircle } from 'lucide-react'
import BottomNav from '../components/layout/BottomNav'

export default function Dashboard() {
  const { profile } = useAuthStore()
  const navigate = useNavigate()

  const stats = [
    { label: 'Gyaan Points', value: profile?.gyaan_points || 0, icon: Trophy, color: 'text-yellow-500', bg: 'bg-yellow-50' },
    { label: 'Day Streak', value: profile?.streak_days || 0, icon: Flame, color: 'text-orange-500', bg: 'bg-orange-50' },
    { label: 'Study Mins', value: profile?.total_study_minutes || 0, icon: Clock, color: 'text-blue-500', bg: 'bg-blue-50' },
  ]

  return (
    <div className="pb-24 lg:pb-0 lg:pl-64 min-h-screen bg-cream">
      {/* Top Header */}
      <header className="p-6 flex justify-between items-center bg-white border-b border-indigo-light sticky top-0 z-40">
        <div>
          <p className="text-indigo-mid text-sm font-bold opacity-70 uppercase tracking-wider">Class {profile?.class_standard || 10} • {profile?.board || 'CBSE'}</p>
          <h1 className="text-2xl font-extrabold text-indigo">Namaste, {profile?.full_name?.split(' ')[0] || 'Student'}!</h1>
        </div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-xs font-bold text-indigo">Lvl 1 Explorer</p>
            <div className="w-24 h-1.5 bg-indigo-light rounded-full mt-1 overflow-hidden">
              <div className="h-full bg-saffron w-1/3 rounded-full" />
            </div>
          </div>
          <Link to="/profile">
            <div className="w-10 h-10 rounded-full bg-indigo-light flex items-center justify-center border-2 border-white shadow-sm overflow-hidden">
               {profile?.avatar_url ? <img src={profile.avatar_url} alt="Profile" /> : <div className="text-indigo font-bold">{profile?.full_name?.charAt(0) || 'S'}</div>}
            </div>
          </Link>
        </div>
      </header>

      <main className="p-6 space-y-8 max-w-5xl mx-auto">
        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-4">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Card className="p-3 sm:p-4 text-center border-none shadow-sm flex flex-col items-center hover:scale-105 transition-transform cursor-pointer">
                <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-2`}>
                  <stat.icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <p className="text-xl font-extrabold text-indigo leading-none">{stat.value}</p>
                <p className="text-[10px] sm:text-xs font-bold text-indigo-mid opacity-50 uppercase mt-1">{stat.label}</p>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Daily Goal */}
        <Card className="bg-indigo text-white border-none p-6 overflow-hidden relative group">
          <div className="relative z-10">
            <h3 className="text-lg font-bold mb-1">Today's Study Goal</h3>
            <p className="text-indigo-light text-sm mb-6">You've completed 15/45 minutes of study today.</p>
            <div className="w-full h-3 bg-white/10 rounded-full overflow-hidden mb-2">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '33%' }}
                className="h-full bg-saffron"
              />
            </div>
            <div className="flex justify-between text-xs font-bold text-indigo-light">
              <span>33% Complete</span>
              <span>30m Left</span>
            </div>
          </div>
          <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-saffron/20 rounded-full blur-3xl group-hover:scale-110 transition-transform" />
        </Card>

        {/* Recommended Chapters */}
        <section>
          <div className="flex justify-between items-center mb-4">
            <h2 className="text-xl font-extrabold text-indigo">Jump Back In</h2>
            <Link to="/subjects" className="text-saffron font-bold text-sm flex items-center gap-1 hover:underline">
              View All <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              { subject: 'Maths', chapter: 'Real Numbers', progress: 65, color: 'bg-blue-500', path: '/subject/1' },
              { subject: 'Science', chapter: 'Life Processes', progress: 40, color: 'bg-green-500', path: '/subject/2' },
            ].map((item, i) => (
              <Card key={i} onClick={() => navigate(item.path)} className="p-4 flex items-center gap-4 hover:border-indigo transition-all cursor-pointer group">
                <div className={`w-12 h-12 rounded-2xl ${item.color}/10 flex items-center justify-center text-xl group-hover:scale-110 transition-transform`}>
                   {item.subject === 'Maths' ? '∛' : '🔬'}
                </div>
                <div className="flex-1 text-left">
                  <p className="text-xs font-bold text-indigo-mid opacity-60 uppercase">{item.subject}</p>
                  <p className="font-bold text-indigo">{item.chapter}</p>
                  <div className="w-full h-1.5 bg-indigo-light rounded-full mt-2 overflow-hidden">
                    <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.progress}%` }} />
                  </div>
                </div>
                <PlayCircle className="w-8 h-8 text-indigo-mid opacity-20 group-hover:text-saffron group-hover:opacity-100 transition-all" />
              </Card>
            ))}
          </div>
        </section>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-4">
          <Card onClick={() => navigate('/doubt-solver')} className="p-4 bg-saffron/5 border-saffron/20 flex flex-col items-center text-center group cursor-pointer hover:bg-saffron transition-all active:scale-95">
            <div className="w-12 h-12 rounded-full bg-saffron text-white flex items-center justify-center mb-3 shadow-lg shadow-saffron/20 group-hover:bg-white group-hover:text-saffron transition-colors">
              <MessageSquare className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-sm group-hover:text-white transition-colors">Ask Doubt AI</h4>
            <p className="text-[10px] opacity-60 mt-1 group-hover:text-white/80 transition-colors">Instant solutions for any question</p>
          </Card>
          <Card onClick={() => navigate('/tests')} className="p-4 bg-indigo/5 border-indigo/20 flex flex-col items-center text-center group cursor-pointer hover:bg-indigo transition-all active:scale-95">
            <div className="w-12 h-12 rounded-full bg-indigo text-white flex items-center justify-center mb-3 shadow-lg shadow-indigo/20 group-hover:bg-white group-hover:text-indigo transition-colors">
              <Target className="w-6 h-6" />
            </div>
            <h4 className="font-bold text-sm group-hover:text-white transition-colors">Take a Test</h4>
            <p className="text-[10px] opacity-60 mt-1 group-hover:text-white/80 transition-colors">Challenge yourself today</p>
          </Card>
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
