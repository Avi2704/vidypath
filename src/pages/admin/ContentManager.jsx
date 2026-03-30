import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '../../components/ui/Card'
import { Button } from '../../components/ui/Button'
import {
  Search,
  Plus,
  Edit3,
  Trash2,
  ChevronRight,
  BookOpen,
  FileText,
  Layout,
  Filter,
  MoreVertical,
  CheckCircle2,
  XCircle,
  ArrowLeft
} from 'lucide-react'
import { useNavigate } from 'react-router-dom'

const MOCK_SUBJECTS = [
  { id: '1', name: 'Mathematics', chapters: 12, questions: 450, status: 'Published' },
  { id: '2', name: 'Science', chapters: 15, questions: 520, status: 'Published' },
  { id: '3', name: 'English', chapters: 10, questions: 300, status: 'Published' },
  { id: '4', name: 'Social Science', chapters: 14, questions: 380, status: 'Draft' },
]

export default function ContentManager() {
  const navigate = useNavigate()
  const [activeTab, setActiveTab] = useState('subjects')

  return (
    <div className="p-4 sm:p-6 max-w-7xl mx-auto pb-24 lg:pb-8 font-body">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6 mb-12">
        <div className="flex items-center gap-4">
          <button onClick={() => navigate('/admin')} className="p-3 bg-white border border-indigo-light text-indigo rounded-2xl hover:bg-indigo-light transition-all shadow-sm">
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h1 className="text-3xl font-black text-indigo tracking-tight">Content Management</h1>
            <p className="text-indigo-mid opacity-50 font-bold text-xs uppercase tracking-widest mt-1">Manage curriculum, subjects, and chapters</p>
          </div>
        </div>
        <div className="flex gap-4 w-full md:w-auto">
           <Button className="flex-1 md:flex-none shadow-xl shadow-indigo/20 flex items-center justify-center gap-2 h-14 px-8 rounded-2xl font-black uppercase text-xs tracking-widest">
             <Plus className="w-5 h-5" /> Add New {activeTab === 'subjects' ? 'Subject' : 'Chapter'}
           </Button>
        </div>
      </header>

      <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mb-8">
        <div className="flex bg-indigo-light/20 p-1.5 rounded-2xl w-full sm:w-auto">
          {['subjects', 'chapters', 'questions'].map(tab => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 px-8 py-3 rounded-xl font-black uppercase text-[10px] tracking-[0.2em] transition-all duration-300 ${
                activeTab === tab ? 'bg-indigo text-white shadow-lg' : 'text-indigo-mid opacity-50 hover:opacity-100'
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        <div className="relative w-full sm:w-80 group">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-mid opacity-30 group-focus-within:opacity-100 transition-all" />
          <input
            type="text"
            placeholder={`Search ${activeTab}...`}
            className="w-full pl-12 pr-4 py-4 bg-white border border-indigo-light rounded-2xl outline-none focus:border-indigo shadow-sm font-bold text-indigo"
          />
        </div>
      </div>

      <Card className="p-0 overflow-hidden border-indigo-light/50 shadow-xl rounded-[2rem]">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-indigo-light/10 border-b border-indigo-light/50">
              <tr>
                <th className="px-8 py-5 text-[10px] font-black text-indigo-mid uppercase tracking-[0.2em]">Name</th>
                <th className="px-8 py-5 text-[10px] font-black text-indigo-mid uppercase tracking-[0.2em]">Chapters</th>
                <th className="px-8 py-5 text-[10px] font-black text-indigo-mid uppercase tracking-[0.2em]">Questions</th>
                <th className="px-8 py-5 text-[10px] font-black text-indigo-mid uppercase tracking-[0.2em]">Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-indigo-mid uppercase tracking-[0.2em] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-indigo-light/50">
              {MOCK_SUBJECTS.map((item) => (
                <tr key={item.id} className="hover:bg-indigo-light/5 transition-colors group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-indigo-light flex items-center justify-center font-black text-indigo shadow-inner group-hover:bg-indigo group-hover:text-white transition-all">
                        {item.name[0]}
                      </div>
                      <span className="font-black text-indigo tracking-tight">{item.name}</span>
                    </div>
                  </td>
                  <td className="px-8 py-6 font-bold text-indigo-mid">{item.chapters}</td>
                  <td className="px-8 py-6 font-bold text-indigo-mid">{item.questions}</td>
                  <td className="px-8 py-6">
                    <span className={`px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest ${item.status === 'Published' ? 'bg-green-50 text-green border border-green-100' : 'bg-yellow-50 text-yellow-600 border border-yellow-100'}`}>
                      {item.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-right">
                    <div className="flex justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2.5 bg-white border border-indigo-light text-indigo rounded-xl hover:bg-indigo hover:text-white transition-all shadow-sm">
                        <Edit3 className="w-4 h-4" />
                      </button>
                      <button className="p-2.5 bg-white border border-red-100 text-red-500 rounded-xl hover:bg-red-500 hover:text-white transition-all shadow-sm">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
