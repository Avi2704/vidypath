import React from 'react'
import { motion } from 'framer-motion'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import {
  Users,
  BarChart3,
  Calendar,
  BookOpen,
  Plus,
  TrendingUp,
  AlertCircle,
  FileText,
  ChevronRight,
  Search,
  Filter
} from 'lucide-react'

const CLASS_STATS = [
  { label: 'Avg Attendance', value: '94%', trend: '+2%', icon: Users, color: 'text-blue-500' },
  { label: 'Avg Score', value: '78%', trend: '+5%', icon: TrendingUp, color: 'text-green-500' },
  { label: 'Homework Done', value: '82%', trend: '-1%', icon: BookOpen, color: 'text-saffron' },
  { label: 'At Risk Students', value: '4', trend: '0', icon: AlertCircle, color: 'text-red-500' },
]

export default function SchoolDashboard() {
  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto pb-24 lg:pb-8">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6 mb-12">
        <div>
          <p className="text-indigo-mid font-bold text-xs uppercase tracking-widest mb-1">School Administrator</p>
          <h1 className="text-3xl font-extrabold text-indigo">St. Xavier's Academy</h1>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
           <Button variant="outline" className="flex-1 md:flex-none">Assign Homework</Button>
           <Button className="flex-1 md:flex-none shadow-lg shadow-indigo/20">Create Test</Button>
        </div>
      </header>

      {/* Grid Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-12">
        {CLASS_STATS.map((stat, i) => (
          <Card key={i} className="p-6 border-none shadow-sm">
            <div className="flex justify-between items-start mb-4">
              <div className={`w-10 h-10 rounded-xl bg-indigo-light/20 flex items-center justify-center ${stat.color}`}>
                <stat.icon className="w-6 h-6" />
              </div>
              <span className={`text-[10px] font-black px-2 py-0.5 rounded-lg ${stat.trend.startsWith('+') ? 'bg-green-100 text-green' : 'bg-red-100 text-red-500'}`}>
                {stat.trend}
              </span>
            </div>
            <p className="text-2xl font-black text-indigo leading-none">{stat.value}</p>
            <p className="text-[10px] font-bold text-indigo-mid opacity-50 uppercase mt-1 tracking-wider">{stat.label}</p>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-8">
          {/* Performance Chart Placeholder */}
          <Card className="p-8">
            <div className="flex justify-between items-center mb-8">
               <h3 className="text-xl font-extrabold text-indigo flex items-center gap-2">
                 <BarChart3 className="w-5 h-5" /> Class Performance Trend
               </h3>
               <div className="flex gap-2">
                  <select className="bg-indigo-light/30 border-none rounded-xl px-3 py-1.5 text-xs font-bold text-indigo outline-none">
                    <option>Class 10-A</option>
                    <option>Class 10-B</option>
                  </select>
               </div>
            </div>
            <div className="h-64 bg-indigo-light/10 rounded-3xl border-2 border-dashed border-indigo-light flex items-center justify-center">
               <p className="text-indigo-mid opacity-40 font-bold">Analytics Chart Loading...</p>
            </div>
          </Card>

          <Card className="p-0 overflow-hidden">
            <div className="p-6 border-b border-indigo-light flex justify-between items-center">
               <h3 className="font-extrabold text-indigo">Recent Submissions</h3>
               <button className="text-saffron font-bold text-xs hover:underline">View All Students</button>
            </div>
            <div className="divide-y divide-indigo-light">
               {[
                 { name: 'Arjun Kumar', task: 'Maths HW #2', score: '95%', time: '2h ago' },
                 { name: 'Priya Sharma', task: 'Physics Lab', score: '88%', time: '4h ago' },
                 { name: 'Rahul Verma', task: 'English Essay', score: '72%', time: '6h ago' },
               ].map((sub, i) => (
                 <div key={i} className="p-4 flex items-center gap-4 hover:bg-indigo-light/10 transition-all">
                    <div className="w-10 h-10 rounded-xl bg-indigo-light flex items-center justify-center font-bold text-indigo">
                       {sub.name.charAt(0)}
                    </div>
                    <div className="flex-1">
                       <p className="text-sm font-bold text-indigo">{sub.name}</p>
                       <p className="text-[10px] font-bold text-indigo-mid opacity-50 uppercase">{sub.task}</p>
                    </div>
                    <div className="text-right">
                       <p className="text-sm font-black text-indigo">{sub.score}</p>
                       <p className="text-[10px] font-bold text-indigo-mid opacity-40 uppercase">{sub.time}</p>
                    </div>
                 </div>
               ))}
            </div>
          </Card>
        </div>

        <div className="lg:col-span-1 space-y-8">
           <Card className="p-6">
              <h3 className="font-extrabold text-indigo mb-6">Class Composition</h3>
              <div className="space-y-6">
                 {[
                   { sub: 'Mathematics', avg: 82, color: 'bg-blue-500' },
                   { sub: 'Science', avg: 65, color: 'bg-green-500' },
                   { sub: 'English', avg: 91, color: 'bg-orange-500' },
                   { sub: 'S. Science', avg: 74, color: 'bg-purple-500' },
                 ].map((s, i) => (
                   <div key={i}>
                      <div className="flex justify-between items-center mb-1.5">
                         <p className="text-xs font-bold text-indigo">{s.sub}</p>
                         <p className="text-xs font-black text-indigo-mid">{s.avg}%</p>
                      </div>
                      <div className="w-full h-1.5 bg-indigo-light rounded-full overflow-hidden">
                         <motion.div
                          initial={{ width: 0 }}
                          animate={{ width: `${s.avg}%` }}
                          className={`h-full ${s.color}`}
                         />
                      </div>
                   </div>
                 ))}
              </div>
           </Card>

           <Card className="bg-indigo p-6 text-white border-none overflow-hidden relative">
              <div className="relative z-10">
                 <h4 className="font-bold flex items-center gap-2 mb-4">
                   <AlertCircle className="w-5 h-5 text-saffron" /> Attention Needed
                 </h4>
                 <p className="text-xs text-indigo-light mb-6 opacity-80 leading-relaxed">
                   4 students have not completed any tests this week. They are at risk of falling behind the curriculum.
                 </p>
                 <Button variant="secondary" size="sm" className="w-full py-3 rounded-xl flex items-center justify-center gap-2">
                    Message Parents <ChevronRight className="w-4 h-4" />
                 </Button>
              </div>
              <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-saffron/20 rounded-full blur-3xl" />
           </Card>
        </div>
      </div>
    </div>
  )
}
