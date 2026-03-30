import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import {
  Users,
  TrendingUp,
  Clock,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  Bell,
  MessageCircle,
  BarChart3,
  Calendar
} from 'lucide-react'
import { Link } from 'react-router-dom'
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell
} from 'recharts'

const STUDY_TIME_DATA = [
  { day: 'Mon', mins: 45 },
  { day: 'Tue', mins: 60 },
  { day: 'Wed', mins: 30 },
  { day: 'Thu', mins: 90 },
  { day: 'Fri', mins: 45 },
  { day: 'Sat', mins: 120 },
  { day: 'Sun', mins: 15 },
]

const SUBJECT_PROGRESS = [
  { name: 'Maths', value: 75, color: '#1A1F6E' },
  { name: 'Science', value: 40, color: '#006A4E' },
  { name: 'English', value: 90, color: '#FF6B00' },
]

export default function ParentDashboard() {
  const [selectedChild, setSelectedChild] = useState('Arjun')

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto pb-24 lg:pb-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div>
          <p className="text-saffron font-bold text-xs uppercase tracking-widest mb-1">Parent Command Center</p>
          <h1 className="text-3xl font-extrabold text-indigo">Namaste, Parent!</h1>
        </div>
        <div className="flex items-center gap-4 bg-white p-2 rounded-2xl shadow-sm border border-indigo-light">
          <div className="flex -space-x-2">
            <div className="w-10 h-10 rounded-full bg-indigo text-white border-2 border-white flex items-center justify-center font-bold">A</div>
            <div className="w-10 h-10 rounded-full bg-indigo-light text-indigo border-2 border-white flex items-center justify-center font-bold opacity-50">S</div>
          </div>
          <select
            value={selectedChild}
            onChange={(e) => setSelectedChild(e.target.value)}
            className="bg-transparent font-bold text-indigo outline-none cursor-pointer pr-4"
          >
            <option>Arjun's Progress</option>
            <option>Sanya's Progress</option>
          </select>
        </div>
      </header>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
         {[
           { label: 'Today Study', value: '45m', icon: Clock, color: 'text-blue-500', bg: 'bg-blue-50' },
           { label: 'Avg Accuracy', value: '82%', icon: TrendingUp, color: 'text-green-500', bg: 'bg-green-50' },
           { label: 'Tests Done', value: '14', icon: CheckCircle2, color: 'text-indigo', bg: 'bg-indigo-light/30' },
           { label: 'Weak Areas', value: '3', icon: AlertCircle, color: 'text-red-500', bg: 'bg-red-50' },
         ].map((stat, i) => (
           <Card key={i} className="p-4 border-none shadow-sm flex flex-col items-center text-center">
             <div className={`w-10 h-10 rounded-xl ${stat.bg} flex items-center justify-center mb-2`}>
                <stat.icon className={`w-6 h-6 ${stat.color}`} />
             </div>
             <p className="text-xl font-extrabold text-indigo leading-none">{stat.value}</p>
             <p className="text-[10px] font-bold text-indigo-mid opacity-50 uppercase mt-1">{stat.label}</p>
           </Card>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Study Time Chart */}
        <div className="lg:col-span-2 space-y-6">
           <Card className="p-6">
              <div className="flex justify-between items-center mb-6">
                 <h3 className="font-extrabold text-indigo flex items-center gap-2">
                   <BarChart3 className="w-5 h-5" /> Weekly Study Heatmap
                 </h3>
                 <span className="text-xs font-bold text-indigo-mid opacity-60">Last 7 Days</span>
              </div>
              <div className="h-64 w-full">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={STUDY_TIME_DATA}>
                    <defs>
                      <linearGradient id="colorMins" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#1A1F6E" stopOpacity={0.1}/>
                        <stop offset="95%" stopColor="#1A1F6E" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#E8EAFF" />
                    <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#1A1F6E', fontSize: 10, fontWeight: 700 }} />
                    <YAxis hide />
                    <Tooltip
                      contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(26, 31, 110, 0.1)' }}
                      labelStyle={{ fontWeight: 800, color: '#1A1F6E' }}
                    />
                    <Area type="monotone" dataKey="mins" stroke="#1A1F6E" strokeWidth={3} fillOpacity={1} fill="url(#colorMins)" />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
           </Card>

           <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <Card className="p-6">
                 <h3 className="font-extrabold text-indigo mb-4">Upcoming Deadlines</h3>
                 <div className="space-y-4">
                    {[
                      { title: 'Maths Unit Test', date: 'Mar 28', urgent: true },
                      { title: 'Science Homework', date: 'Mar 30', urgent: false },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-3 rounded-xl bg-indigo-light/20">
                         <div className="flex items-center gap-3">
                            <Calendar className="w-4 h-4 text-indigo-mid" />
                            <p className="text-xs font-bold text-indigo">{item.title}</p>
                         </div>
                         <span className={`text-[10px] font-black px-2 py-0.5 rounded-lg ${item.urgent ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                            {item.date}
                         </span>
                      </div>
                    ))}
                 </div>
              </Card>

              <Card className="p-6">
                 <h3 className="font-extrabold text-indigo mb-4">Recent Doubts</h3>
                 <div className="space-y-4">
                    {[
                      { q: 'Why is mitochondria called power house?', status: 'Solved' },
                      { q: 'Integration of sin(x) formula', status: 'Solved' },
                    ].map((item, i) => (
                      <div key={i} className="flex flex-col p-3 rounded-xl bg-indigo-light/20">
                         <p className="text-xs font-bold text-indigo line-clamp-1">{item.q}</p>
                         <p className="text-[10px] font-bold text-green mt-1 flex items-center gap-1">
                            <CheckCircle2 className="w-3 h-3" /> AI {item.status}
                         </p>
                      </div>
                    ))}
                 </div>
              </Card>
           </div>
        </div>

        {/* Right: Subject Progress */}
        <div className="lg:col-span-1 space-y-6">
           <Card className="p-6">
              <h3 className="font-extrabold text-indigo mb-6">Subject Progress</h3>
              <div className="h-64 w-full relative">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                       <Pie
                          data={SUBJECT_PROGRESS}
                          innerRadius={60}
                          outerRadius={80}
                          paddingAngle={5}
                          dataKey="value"
                       >
                          {SUBJECT_PROGRESS.map((entry, index) => (
                             <Cell key={`cell-${index}`} fill={entry.color} />
                          ))}
                       </Pie>
                       <Tooltip />
                    </PieChart>
                 </ResponsiveContainer>
                 <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
                    <p className="text-2xl font-black text-indigo">68%</p>
                    <p className="text-[10px] font-bold text-indigo-mid opacity-50 uppercase">Overall</p>
                 </div>
              </div>
              <div className="space-y-3 mt-4">
                 {SUBJECT_PROGRESS.map((sub, i) => (
                    <div key={i} className="flex justify-between items-center">
                       <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: sub.color }} />
                          <span className="text-xs font-bold text-indigo">{sub.name}</span>
                       </div>
                       <span className="text-xs font-black text-indigo-mid">{sub.value}%</span>
                    </div>
                 ))}
              </div>
           </Card>

           <Card className="bg-indigo text-white p-6 border-none overflow-hidden relative">
              <div className="relative z-10">
                 <h3 className="font-extrabold mb-4 flex items-center gap-2">
                   <MessageCircle className="w-5 h-5 text-saffron" /> Message Arjun
                 </h3>
                 <p className="text-indigo-light text-xs mb-6 opacity-80">
                   Send a quick encouragement note to your child's dashboard.
                 </p>
                 <div className="flex gap-2">
                    <input
                      placeholder="Great job today!"
                      className="flex-1 bg-white/10 border-none rounded-xl px-4 py-2 text-sm outline-none"
                    />
                    <Button variant="secondary" size="sm" className="px-4">Send</Button>
                 </div>
              </div>
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-saffron/20 rounded-full blur-3xl" />
           </Card>

           <Button variant="outline" className="w-full py-4 flex items-center justify-center gap-2 font-bold text-indigo border-indigo-light">
              View Detailed History <ChevronRight className="w-5 h-5" />
           </Button>
        </div>
      </div>
    </div>
  )
}
