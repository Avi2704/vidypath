import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { useChapter } from '../hooks/useChapters'
import { useSubject } from '../hooks/useSubjects'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import {
  ChevronLeft,
  Play,
  BookOpen,
  FileText,
  CheckCircle2,
  ExternalLink,
  Download,
  ChevronDown,
  ChevronUp,
  Sparkles,
  ArrowRight
} from 'lucide-react'

export default function Chapter() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { data: chapter, isLoading: chapterLoading } = useChapter(id)
  const { data: subject, isLoading: subjectLoading } = useSubject(chapter?.subject_id)
  const [activeTab, setActiveTab] = useState('concepts')
  const [expandedSolution, setExpandedSolution] = useState(null)

  if (chapterLoading || subjectLoading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[50vh]">
        <div className="w-10 h-10 border-4 border-indigo border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  if (!chapter) return <div className="p-10 text-center font-bold text-indigo">Chapter not found</div>

  return (
    <div className="pb-24 lg:pb-8">
      {/* Hero Section */}
      <div className={`w-full ${subject?.color_hex || 'bg-indigo'} text-white pt-10 pb-20 px-6 relative overflow-hidden`}>
        <div className="max-w-5xl mx-auto relative z-10">
          <Link to={`/subject/${subject?.id}`} className="inline-flex items-center gap-2 text-white/80 font-bold mb-6 hover:text-white transition-all">
            <ChevronLeft className="w-5 h-5" />
            {subject?.name}
          </Link>
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
            <div>
              <span className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mb-4 inline-block">
                Chapter {chapter.order_index}
              </span>
              <h1 className="text-4xl md:text-5xl font-extrabold mb-4">{chapter.title}</h1>
              <div className="flex flex-wrap gap-4 text-sm font-medium text-white/80">
                <span className="flex items-center gap-1"><BookOpen className="w-4 h-4" /> 12 Key Concepts</span>
                <span className="flex items-center gap-1"><FileText className="w-4 h-4" /> NCERT Solutions</span>
                <span className="flex items-center gap-1"><CheckCircle2 className="w-4 h-4" /> 45 Practice Qs</span>
              </div>
            </div>
            <Button
              onClick={() => navigate(`/chapter/${id}/practice`)}
              className="bg-white text-indigo hover:bg-white/90 px-8 py-4 text-lg shadow-xl shadow-black/10 flex items-center gap-2"
            >
              Practice Now <ArrowRight className="w-5 h-5" />
            </Button>
          </div>
        </div>
        {/* Abstract Shapes */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -mr-20 -mt-20 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-saffron/20 rounded-full -ml-40 -mb-40 blur-3xl" />
      </div>

      <div className="max-w-5xl mx-auto px-4 -mt-10 relative z-20">
        <div className="flex gap-2 mb-6 bg-white p-1.5 rounded-2xl shadow-lg shadow-indigo/5 border border-indigo-light overflow-x-auto no-scrollbar">
          {[
            { id: 'concepts', label: 'Key Concepts', icon: Sparkles },
            { id: 'ncert', label: 'NCERT Solutions', icon: BookOpen },
            { id: 'videos', label: 'Video Lessons', icon: Play },
            { id: 'notes', label: 'Study Notes', icon: FileText },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-bold text-sm whitespace-nowrap transition-all ${
                activeTab === tab.id ? 'bg-indigo text-white shadow-md' : 'text-indigo-mid opacity-60 hover:opacity-100'
              }`}
            >
              <tab.icon className="w-4 h-4" />
              {tab.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'concepts' && (
            <motion.div
              key="concepts"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {chapter.key_concepts?.map((concept, idx) => (
                  <Card key={idx} className="p-6 group hover:border-indigo transition-all">
                    <div className="flex items-start gap-4">
                      <div className="w-10 h-10 rounded-xl bg-indigo-light flex items-center justify-center font-bold text-indigo group-hover:bg-indigo group-hover:text-white transition-all">
                        {idx + 1}
                      </div>
                      <div className="flex-1">
                        <h4 className="font-bold text-indigo mb-2 text-lg">{concept}</h4>
                        <p className="text-sm text-indigo-mid opacity-70 leading-relaxed">
                          Core understanding of this concept is vital for the upcoming board exams.
                          We cover this in detail with 3 major examples.
                        </p>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'ncert' && (
            <motion.div
              key="ncert"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-4"
            >
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold text-indigo">Exercise 1.1 Solutions</h3>
                <Button variant="outline" size="sm" className="flex items-center gap-2">
                  <Download className="w-4 h-4" /> Download PDF
                </Button>
              </div>

              {chapter.ncert_solutions?.map((sol, idx) => (
                <Card key={idx} className="p-0 overflow-hidden border-indigo-light">
                  <button
                    onClick={() => setExpandedSolution(expandedSolution === idx ? null : idx)}
                    className="w-full p-6 text-left flex justify-between items-start gap-4"
                  >
                    <div>
                      <span className="text-[10px] font-bold text-indigo-mid opacity-50 uppercase block mb-1">Question {idx + 1}</span>
                      <p className="font-bold text-indigo leading-tight">{sol.question}</p>
                    </div>
                    {expandedSolution === idx ? <ChevronUp className="w-5 h-5 text-indigo-mid" /> : <ChevronDown className="w-5 h-5 text-indigo-mid" />}
                  </button>
                  {expandedSolution === idx && (
                    <div className="px-6 pb-6 pt-2 bg-indigo-light/20 border-t border-indigo-light">
                      <div className="prose prose-sm prose-indigo max-w-none">
                        <p className="text-indigo whitespace-pre-wrap">{sol.solution}</p>
                      </div>
                      {sol.image_url && (
                        <img src={sol.image_url} alt="Solution diagram" className="mt-4 rounded-xl border border-indigo-light max-w-md w-full" />
                      )}
                    </div>
                  )}
                </Card>
              ))}
            </motion.div>
          )}

          {activeTab === 'videos' && (
            <motion.div
              key="videos"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Card className="p-0 overflow-hidden aspect-video bg-black relative group">
                {chapter.video_url ? (
                  <iframe
                    className="w-full h-full"
                    src={chapter.video_url}
                    title="Chapter Video"
                    allowFullScreen
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-white/50">
                    <Play className="w-16 h-16 mb-4 opacity-20" />
                    <p className="font-bold">No video lesson available yet</p>
                  </div>
                )}
              </Card>
              <div className="mt-6 flex items-center justify-between">
                 <div>
                   <h3 className="text-xl font-bold text-indigo">{chapter.title} Full Explanation</h3>
                   <p className="text-sm text-indigo-mid opacity-60">Watch the detailed breakdown by our top faculty.</p>
                 </div>
                 <Button variant="outline" className="flex items-center gap-2">
                   <ExternalLink className="w-4 h-4" /> Watch on YouTube
                 </Button>
              </div>
            </motion.div>
          )}

          {activeTab === 'notes' && (
             <motion.div
              key="notes"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
             >
               <Card className="p-8 prose prose-indigo max-w-none">
                 <h2 className="text-indigo font-extrabold">{chapter.title} - Summary Notes</h2>
                 <p className="text-indigo-mid">These notes are curated by experts to help you revise quickly before exams.</p>
                 <hr className="border-indigo-light" />
                 <h3>Introduction</h3>
                 <p>Chapter {chapter.order_index} deals with the fundamental principles of {subject?.name}. This is a base for many higher-level topics.</p>
                 <ul>
                   <li><strong>Fact 1:</strong> Important point for MCQ.</li>
                   <li><strong>Fact 2:</strong> Commonly asked in 3-mark questions.</li>
                   <li><strong>Diagram 1:</strong> Always label correctly.</li>
                 </ul>
                 <div className="bg-saffron/10 p-4 rounded-xl border border-saffron/20 mt-8">
                    <p className="font-bold text-saffron mb-1 flex items-center gap-2">
                       <Sparkles className="w-4 h-4" /> Pro Tip
                    </p>
                    <p className="text-indigo text-sm m-0">Focus on the last section of this chapter; it accounts for 40% of the marks in previous year papers.</p>
                 </div>
                 <div className="flex justify-end mt-8">
                   <Button className="flex items-center gap-2">
                      <Download className="w-5 h-5" /> Download Full Notes
                   </Button>
                 </div>
               </Card>
             </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
