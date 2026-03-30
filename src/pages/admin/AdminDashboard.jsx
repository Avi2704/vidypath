import React from 'react'
import { motion } from 'framer-motion'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import {
  Users,
  BookOpen,
  Layout,
  TrendingUp,
  Plus,
  FileText,
  BarChart3,
  AlertCircle,
  Settings,
  ChevronRight,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const STATS = [
  { label: 'Total Students', value: '4,250', trend: '+12%', icon: Users, color: 'text-blue-500' },
  { label: 'Active Courses', value: '48', trend: '0%', icon: BookOpen, color: 'text-green-500' },
  { label: 'Total Revenue', value: '₹1.2L', trend: '+8%', icon: TrendingUp, color: 'text-saffron' },
  { label: 'Reports', value: '14', trend: '-5%', icon: AlertCircle, color: 'text-red-500' },
]

export default function AdminDashboard() {
  const navigate = useNavigate()

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto pb-24 lg:pb-8 font-body">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div>
          <div className="flex items-center gap-2 text-saffron font-bold text-xs uppercase tracking-widest mb-1">
            <ShieldCheck className="w-4 h-4" /> System Administrator
          </div>
          <h1 className="text-3xl font-black text-indigo tracking-tight">Platform Overview</h1>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
           <Button variant="outline" onClick={() => navigate('/admin/content')} className="flex-1 md:flex-none">Manage Content</Button>
           <Button onClick={() => navigate('/admin/create-test')} className="flex-1 md:flex-none shadow-xl shadow-indigo/20 flex items-center justify-center gap-2">
             <Plus className="w-5 h-5" /> New Assessment
           </Button>
        </div>
      </header>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {STATS.map((stat, i) => (
          <Card key={i} className="p-6 border-indigo-light/50 shadow-sm hover:shadow-md transition-all">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-12 h-12 rounded-2xl bg-indigo-light/20 flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className={`text-[10px] font-black px-2 py-1 rounded-lg ${stat.trend.startsWith('+') ? 'bg-green-50 text-green' : 'bg-red-50 text-red-500'}`}>
                {stat.trend}
              </span>
            </div>
            <p className="text-2xl font-black text-indigo leading-none">{stat.value}</p>
            <p className="text-[10px] font-black text-indigo-mid opacity-40 uppercase mt-2 tracking-[0.1em]">{stat.label}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          <Card className="p-8 border-indigo-light/50">
            <div className="flex justify-between items-center mb-8">
               <h3 className="text-xl font-black text-indigo flex items-center gap-3">
                 <BarChart3 className="w-5 h-5 text-saffron" /> Platform Performance
               </h3>
               <div className="flex gap-2">
                  <select className="bg-indigo-light/30 border-none rounded-xl px-4 py-2 text-xs font-bold text-indigo outline-none cursor-pointer">
                    <option>Last 30 Days</option>
                    <option>Last 7 Days</option>
                  </select>
               </div>
            </div>
            <div className="h-72 bg-indigo-light/10 rounded-[2rem] border-2 border-dashed border-indigo-light/50 flex flex-col items-center justify-center text-center p-8">
               <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-lg mb-4">
                  <TrendingUp className="w-8 h-8 text-indigo-light" />
               </div>
               <p className="text-indigo font-bold text-lg">Detailed Analytics are Loading...</p>
               <p className="text-indigo-mid opacity-50 text-sm max-w-xs mt-2">Connecting to Realtime stream for user engagement metrics.</p>
            </div>
          </Card>

          <Card className="p-0 overflow-hidden border-indigo-light/50">
            <div className="p-6 border-b border-indigo-light/50 flex justify-between items-center bg-indigo-light/10">
               <h3 className="font-black text-indigo uppercase text-xs tracking-widest">Recent Activity</h3>
               <button className="text-saffron font-black text-[10px] hover:underline uppercase tracking-widest">View System Log</button>
            </div>
            <div className="divide-y divide-indigo-light/50">
               {[
                 { user: 'Admin', action: 'Created "Final Mock Exam 2024"', target: 'Assessments', time: '10m ago' },
                 { user: 'Student #421', action: 'Purchased Pro Plan', target: 'Monetization', time: '25m ago' },
                 { user: 'Content Team', action: 'Updated Maths Chapter 4', target: 'CMS', time: '1h ago' },
                 { user: 'System', action: 'Auto-moderated group chat', target: 'Social', time: '2h ago' },
               ].map((log, i) => (
                 <div key={i} className="p-5 flex items-center gap-4 hover:bg-indigo-light/10 transition-all cursor-pointer group">
                    <div className="w-10 h-10 rounded-xl bg-indigo text-white flex items-center justify-center font-black text-xs shadow-lg shadow-indigo/20">
                       {log.user[0]}
                    </div>
                    <div className="flex-1">
                       <p className="text-sm font-bold text-indigo group-hover:text-indigo-mid transition-colors">{log.action}</p>
                       <div className="flex items-center gap-2 mt-1">
                          <span className="text-[9px] font-black text-indigo-mid opacity-40 uppercase tracking-widest">{log.target}</span>
                          <span className="w-1 h-1 rounded-full bg-indigo-light" />
                          <span className="text-[9px] font-bold text-indigo-mid opacity-40">{log.time}</span>
                       </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-indigo-light group-hover:text-indigo transition-all group-hover:translate-x-1" />
                 </div>
               ))}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-8">
           <Card className="p-6 border-indigo-light/50 shadow-sm bg-indigo text-white border-none overflow-hidden relative group">
              <div className="relative z-10">
                <h3 className="font-black mb-6 uppercase text-[10px] tracking-[0.2em] opacity-50">Quick Controls</h3>
                <div className="space-y-3">
                   <button className="w-full p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-all text-left flex items-center gap-4 group/btn border border-white/5 shadow-lg backdrop-blur-md">
                      <div className="w-10 h-10 rounded-xl bg-saffron flex items-center justify-center shadow-lg group-hover/btn:rotate-12 transition-transform">
                         <ShieldCheck className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                         <p className="text-xs font-black uppercase tracking-widest">Global Security</p>
                         <p className="text-[10px] opacity-50">Manage AI Moderation</p>
                      </div>
                   </button>
                   <button className="w-full p-4 bg-white/10 hover:bg-white/20 rounded-2xl transition-all text-left flex items-center gap-4 group/btn border border-white/5 shadow-lg backdrop-blur-md">
                      <div className="w-10 h-10 rounded-xl bg-blue-500 flex items-center justify-center shadow-lg group-hover/btn:rotate-12 transition-transform">
                         <Settings className="w-5 h-5 text-white" />
                      </div>
                      <div className="flex-1">
                         <p className="text-xs font-black uppercase tracking-widest">App Config</p>
                         <p className="text-[10px] opacity-50">Maintenance Mode: Off</p>
                      </div>
                   </button>
                </div>
              </div>
              <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-saffron/10 rounded-full blur-3xl group-hover:scale-125 transition-transform duration-1000" />
           </Card>

           <Card className="p-6 border-indigo-light/50 shadow-sm">
              <h3 className="font-black text-indigo mb-6 uppercase text-[10px] tracking-[0.2em] opacity-40">System Status</h3>
              <div className="space-y-4">
                 {[
                   { name: 'Auth Server', status: 'Online', color: 'text-green' },
                   { name: 'Database (Supabase)', status: 'Live', color: 'text-green' },
                   { name: 'AI Engine (GPT-4o)', status: 'Active', color: 'text-green' },
                   { name: 'Media Storage', status: 'Stable', color: 'text-green' },
                 ].map((s, i) => (
                   <div key={i} className="flex justify-between items-center p-3 rounded-xl bg-indigo-light/10 border border-indigo-light/10">
                      <p className="text-xs font-bold text-indigo">{s.name}</p>
                      <div className="flex items-center gap-2">
                         <span className={`text-[10px] font-black uppercase tracking-widest ${s.color}`}>{s.status}</span>
                         <CheckCircle2 className={`w-3 h-3 ${s.color}`} />
                      </div>
                   </div>
                 ))}
              </div>
           </Card>

           <Card className="p-8 bg-gradient-to-br from-saffron to-orange-600 text-white border-none shadow-2xl relative overflow-hidden group cursor-pointer">
              <div className="relative z-10">
                 <h4 className="text-3xl font-black mb-2 tracking-tighter">Support Queue</h4>
                 <p className="text-sm font-bold opacity-80 mb-6">4 Tickets awaiting response from high-priority students.</p>
                 <Button variant="outline" className="bg-white/10 border-white/30 text-white hover:bg-white/20 rounded-xl px-6 h-12 font-black uppercase text-[10px] tracking-widest w-full flex items-center justify-center gap-2">
                    Open Helpdesk <ChevronRight className="w-4 h-4" />
                 </Button>
              </div>
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-700" />
           </Card>
        </div>
      </div>
    </div>
  )
}
