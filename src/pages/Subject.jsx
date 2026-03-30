import React from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useSubject } from '../hooks/useSubjects'
import { useChapters } from '../hooks/useChapters'
import { Card } from '../components/ui/Card'
import { ChevronLeft, Play, FileText, CheckCircle2, Clock, BarChart3, ChevronRight } from 'lucide-react'

export default function Subject() {
  const { id } = useParams()
  const { data: subject, isLoading: subjectLoading } = useSubject(id)
  const { data: chapters, isLoading: chaptersLoading } = useChapters(id)

  if (subjectLoading || chaptersLoading) {
    return (
      <div className="p-6 flex items-center justify-center min-h-[50vh]">
        <div className="w-10 h-10 border-4 border-indigo border-t-transparent rounded-full animate-spin" />
      </div>
    )
  }

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto pb-24 lg:pb-8">
      <Link to="/subjects" className="inline-flex items-center gap-2 text-indigo font-bold mb-6 hover:translate-x-1 transition-all">
        <ChevronLeft className="w-5 h-5" />
        Back to Subjects
      </Link>

      <div className="flex flex-col md:flex-row gap-8 mb-12 items-center md:items-end">
        <div className={`w-32 h-32 rounded-3xl ${subject?.color_hex || 'bg-indigo'} text-white flex items-center justify-center text-5xl shadow-2xl`}>
          {subject?.icon || '📚'}
        </div>
        <div className="flex-1 text-center md:text-left">
          <p className="text-saffron font-bold text-sm uppercase tracking-widest mb-1">Standard {subject?.class_standard}</p>
          <h1 className="text-4xl font-extrabold text-indigo mb-2">{subject?.name}</h1>
          <p className="text-indigo-mid opacity-70 max-w-xl">{subject?.description || 'Complete syllabus coverage with NCERT solutions and practice tests.'}</p>
        </div>
        <Card className="w-full md:w-auto p-4 flex gap-6 items-center border-none shadow-sm">
           <div className="text-center">
             <p className="text-[10px] font-bold text-indigo-mid opacity-50 uppercase">Chapters</p>
             <p className="text-xl font-extrabold text-indigo">{chapters?.length || 0}</p>
           </div>
           <div className="w-px h-8 bg-indigo-light" />
           <div className="text-center">
             <p className="text-[10px] font-bold text-indigo-mid opacity-50 uppercase">Progress</p>
             <p className="text-xl font-extrabold text-indigo">12%</p>
           </div>
        </Card>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-indigo mb-6 flex items-center gap-2">
          <BarChart3 className="w-5 h-5" />
          Learning Path
        </h2>

        {chapters?.map((chapter, i) => (
          <motion.div
            key={chapter.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.05 }}
          >
            <Link to={`/chapter/${chapter.id}`}>
              <Card className="p-4 hover:border-indigo transition-all cursor-pointer group flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-indigo-light flex items-center justify-center font-bold text-indigo group-hover:bg-indigo group-hover:text-white transition-all">
                  {i + 1}
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-indigo">{chapter.title}</h3>
                  <div className="flex items-center gap-4 mt-1">
                    <span className="flex items-center gap-1 text-[10px] font-bold text-indigo-mid opacity-50">
                      <Clock className="w-3 h-3" /> {chapter.estimated_minutes} mins
                    </span>
                    <span className="flex items-center gap-1 text-[10px] font-bold text-indigo-mid opacity-50">
                      <FileText className="w-3 h-3" /> {chapter.difficulty_level} difficulty
                    </span>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                   {/* Progress Indicator */}
                   <div className="w-8 h-8 rounded-full border-2 border-indigo-light flex items-center justify-center text-indigo-mid group-hover:border-indigo group-hover:text-indigo transition-all">
                      <Play className="w-4 h-4 fill-current" />
                   </div>
                </div>
              </Card>
            </Link>
          </motion.div>
        ))}

        {(!chapters || chapters.length === 0) && (
          <div className="text-center py-20 bg-indigo-light/20 rounded-3xl border-2 border-dashed border-indigo-light">
             <BookOpen className="w-12 h-12 text-indigo-mid opacity-20 mx-auto mb-4" />
             <p className="font-bold text-indigo-mid opacity-50">No chapters added yet for this subject.</p>
          </div>
        )}
      </div>
    </div>
  )
}
