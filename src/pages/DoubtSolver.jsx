import React, { useState, useRef, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import {
  Send,
  Mic,
  Image as ImageIcon,
  Camera,
  History,
  Sparkles,
  User,
  Bot,
  Loader2,
  X,
  Plus,
  Bookmark,
  Languages,
  RotateCcw,
  CheckCircle2,
  ThumbsUp,
  ThumbsDown,
  ChevronRight,
  Info
} from 'lucide-react'
import { supabase } from '../lib/supabaseClient'
import { useAuthStore } from '../store/authStore'

export default function DoubtSolver() {
  const [messages, setMessages] = useState([])
  const [inputText, setInputText] = useState('')
  const [loading, setLoading] = useState(false)
  const [showHistory, setShowHistory] = useState(false)
  const [selectedSubject, setSelectedSubject] = useState('Science')
  const [isListening, setIsListening] = useState(false)
  const { profile } = useAuthStore()
  const messagesEndRef = useRef(null)
  const fileInputRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages, loading])

  const handleQuickQuestion = (text) => {
    setInputText(text)
  }

  const toggleMic = () => {
    setIsListening(!isListening)
    if (!isListening) {
      // Simulate voice recognition start
      setTimeout(() => {
        setIsListening(false)
        setInputText("Explain how photosynthesis works in 3 simple steps")
      }, 3000)
    }
  }

  const handleImageUpload = (e) => {
    const file = e.target.files[0]
    if (file) {
      setLoading(true)
      setTimeout(() => {
        const userMsg = {
          id: Date.now(),
          role: 'user',
          content: "I've uploaded an image of a math problem. Can you solve it?",
          image: URL.createObjectURL(file),
          timestamp: new Date()
        }
        setMessages(prev => [...prev, userMsg])
        generateAiResponse("Based on the image provided, you're looking at a Quadratic Equation. \n\nStep 1: Identify coefficients a=1, b=-5, c=6. \nStep 2: Use the formula x = [-b ± √(b² - 4ac)] / 2a. \nStep 3: Calculating gives x = 3 and x = 2.")
      }, 1000)
    }
  }

  const generateAiResponse = (customText = null) => {
    setLoading(true)
    setTimeout(() => {
      const aiResponse = {
        id: Date.now() + 1,
        role: 'assistant',
        content: customText || `To solve this ${selectedSubject} doubt, here is the step-by-step breakdown: \n\n1. **Core Concept**: Understanding the fundamental laws governing this problem. \n2. **Application**: Applying the formula or rule to your specific values. \n3. **Result**: Your final derived answer with simplified logic. \n\nWould you like me to show another example?`,
        timestamp: new Date(),
        subject: selectedSubject
      }
      setMessages(prev => [...prev, aiResponse])
      setLoading(false)
    }, 2000)
  }

  const handleSendMessage = async (e) => {
    if (e) e.preventDefault()
    if (!inputText.trim()) return

    const userMessage = {
      id: Date.now(),
      role: 'user',
      content: inputText,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    setInputText('')
    generateAiResponse()
  }

  const startNewChat = () => {
    setMessages([])
    setInputText('')
  }

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] lg:h-screen bg-cream font-body selection:bg-indigo selection:text-white">
      {/* Header */}
      <header className="p-4 bg-white border-b border-indigo-light flex justify-between items-center shrink-0 z-40 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-saffron to-orange-500 flex items-center justify-center text-white shadow-lg shadow-saffron/20 animate-pulse">
            <Sparkles className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg font-black text-indigo leading-none tracking-tight">VidyaPath AI Solver</h1>
            <div className="flex items-center gap-2 mt-1">
               <span className="w-1.5 h-1.5 rounded-full bg-green animate-pulse" />
               <p className="text-[10px] font-black text-indigo-mid opacity-50 uppercase tracking-[0.1em]">Class {profile?.class_standard || 10} • {selectedSubject} Active</p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowHistory(!showHistory)}
            className="p-2.5 hover:bg-indigo-light rounded-xl transition-all text-indigo-mid hover:text-indigo active:scale-95"
          >
            <History className="w-6 h-6" />
          </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden relative">
        {/* History Sidebar */}
        <aside className={`absolute inset-y-0 left-0 w-80 bg-white border-r border-indigo-light z-50 transition-all duration-500 lg:relative lg:translate-x-0 ${showHistory ? 'translate-x-0 shadow-2xl' : '-translate-x-full'}`}>
          <div className="p-6 border-b border-indigo-light flex justify-between items-center">
            <h3 className="font-black text-indigo uppercase text-xs tracking-widest opacity-40">Conversation History</h3>
            <button onClick={() => setShowHistory(false)} className="lg:hidden p-2 text-indigo-mid hover:bg-red-50 hover:text-red-500 rounded-lg transition-all">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-4 space-y-3 overflow-y-auto h-full pb-24 no-scrollbar">
            {['How do atoms bond?', 'Pythagoras theorem help', 'Photosynthesis steps'].map((q, i) => (
              <button key={i} className="w-full p-4 text-left rounded-2xl bg-indigo-light/20 hover:bg-indigo hover:text-white transition-all group border border-transparent hover:shadow-xl hover:shadow-indigo/20">
                <p className="text-sm font-bold truncate mb-1">{q}</p>
                <div className="flex justify-between items-center opacity-50 font-black text-[9px] uppercase tracking-tighter">
                   <span>Yesterday</span>
                   <span className="bg-white/20 px-1.5 py-0.5 rounded">Science</span>
                </div>
              </button>
            ))}
            <button
              onClick={startNewChat}
              className="w-full mt-6 flex items-center justify-center gap-3 py-4 border-2 border-dashed border-indigo-light rounded-2xl text-indigo-mid font-black text-xs uppercase tracking-widest hover:border-indigo hover:text-indigo hover:bg-indigo-light/30 transition-all active:scale-95"
            >
              <Plus className="w-4 h-4" /> New Conversation
            </button>
          </div>
        </aside>

        {/* Chat Area */}
        <main className="flex-1 flex flex-col bg-indigo-light/5 overflow-hidden relative">
          <div className="flex-1 overflow-y-auto p-4 sm:p-8 space-y-8 scroll-smooth no-scrollbar">
            <AnimatePresence>
            {messages.length === 0 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="h-full flex flex-col items-center justify-center text-center max-w-lg mx-auto py-12"
              >
                <div className="w-24 h-24 bg-indigo-light/50 rounded-[2.5rem] flex items-center justify-center mb-8 shadow-inner relative overflow-hidden group">
                  <Bot className="w-12 h-12 text-indigo opacity-30 group-hover:scale-110 group-hover:opacity-100 transition-all duration-500" />
                  <div className="absolute inset-0 bg-indigo/5 scale-0 group-hover:scale-100 rounded-full transition-transform duration-700" />
                </div>
                <h2 className="text-3xl font-black text-indigo mb-4 tracking-tighter uppercase tracking-[0.05em]">Ask VidyaPath AI</h2>
                <p className="text-indigo-mid opacity-60 text-base font-medium leading-relaxed mb-12">
                  Stuck on a problem? Send a photo or type your question. I'm trained on your Class {profile?.class_standard || 10} syllabus to help you step-by-step.
                </p>

                <div className="grid grid-cols-1 w-full gap-4">
                  {[
                    { emoji: '🧪', text: "Explain Chemical Reactions simply" },
                    { emoji: '📐', text: "What are Quadratic Equations?" }
                  ].map((item, idx) => (
                    <button
                      key={idx}
                      onClick={() => handleQuickQuestion(item.text)}
                      className="p-5 bg-white rounded-2xl border border-indigo-light/50 text-sm font-bold text-indigo hover:border-indigo hover:shadow-2xl hover:shadow-indigo/5 transition-all text-left flex items-center gap-4 group active:scale-[0.98]"
                    >
                      <div className="w-10 h-10 rounded-xl bg-indigo-light flex items-center justify-center group-hover:bg-indigo group-hover:text-white transition-colors">{item.emoji}</div>
                      <span className="flex-1 opacity-70 group-hover:opacity-100 italic">"{item.text}"</span>
                      <ChevronRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div className={`flex gap-4 max-w-[90%] sm:max-w-[80%] ${msg.role === 'user' ? 'flex-row-reverse' : ''}`}>
                  <div className={`w-10 h-10 rounded-xl flex shrink-0 items-center justify-center shadow-lg ${
                    msg.role === 'user' ? 'bg-indigo text-white' : 'bg-saffron text-white shadow-saffron/20'
                  }`}>
                    {msg.role === 'user' ? <User className="w-6 h-6" /> : <Bot className="w-6 h-6" />}
                  </div>
                  <div className={`space-y-2 ${msg.role === 'user' ? 'text-right' : 'text-left'}`}>
                    <Card className={`p-5 rounded-[2rem] border-none shadow-xl ${
                      msg.role === 'user' ? 'bg-indigo text-white' : 'bg-white text-indigo'
                    }`}>
                      {msg.image && (
                        <img src={msg.image} alt="Doubt" className="rounded-2xl mb-4 max-h-64 object-cover w-full border border-white/20 shadow-inner" />
                      )}
                      <p className="text-sm sm:text-base leading-relaxed whitespace-pre-wrap font-medium">{msg.content}</p>
                    </Card>

                    {msg.role === 'assistant' && (
                      <div className="flex flex-wrap gap-2 pt-1 px-2">
                        <button className="p-2.5 bg-white rounded-xl border border-indigo-light text-indigo-mid hover:text-indigo hover:border-indigo transition-all shadow-sm active:scale-90"><Bookmark className="w-4 h-4" /></button>
                        <button className="p-2.5 bg-white rounded-xl border border-indigo-light text-indigo-mid hover:text-indigo hover:border-indigo transition-all shadow-sm active:scale-90"><RotateCcw className="w-4 h-4" /></button>
                        <div className="w-px h-8 bg-indigo-light/50 mx-1" />
                        <button className="p-2.5 bg-white rounded-xl border border-indigo-light text-green hover:bg-green/10 transition-all shadow-sm active:scale-90"><ThumbsUp className="w-4 h-4" /></button>
                        <button className="p-2.5 bg-white rounded-xl border border-indigo-light text-red-400 hover:bg-red-50 transition-all shadow-sm active:scale-90"><ThumbsDown className="w-4 h-4" /></button>
                        <button className="px-4 py-2 bg-indigo-light text-indigo text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-indigo hover:text-white transition-all shadow-sm ml-auto">Simpler Explain</button>
                      </div>
                    )}
                    <p className="text-[9px] font-black text-indigo-mid opacity-30 uppercase tracking-[0.2em] px-2">
                       {msg.role === 'user' ? 'You' : 'VidyaPath AI'} • {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
            </AnimatePresence>

            {loading && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
                <div className="flex gap-4 max-w-[85%]">
                  <div className="w-10 h-10 rounded-xl bg-saffron text-white flex items-center justify-center animate-bounce">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div className="space-y-2">
                    <Card className="p-5 bg-white border-none shadow-xl flex items-center gap-4 rounded-[2rem]">
                      <Loader2 className="w-5 h-5 animate-spin text-saffron" />
                      <span className="text-sm font-black text-indigo uppercase tracking-widest opacity-40">Synthesizing Solution...</span>
                    </Card>
                  </div>
                </div>
              </motion.div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Listening State Overlay */}
          <AnimatePresence>
            {isListening && (
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 50 }}
                className="absolute inset-x-0 bottom-32 flex justify-center z-50 pointer-events-none"
              >
                <div className="bg-indigo text-white px-8 py-4 rounded-full shadow-3xl flex items-center gap-4 border border-white/10 backdrop-blur-xl">
                   <div className="flex gap-1">
                      {[1,2,3,4].map(i => (
                        <motion.div
                          key={i}
                          animate={{ height: [10, 20, 10] }}
                          transition={{ repeat: Infinity, duration: 0.5, delay: i*0.1 }}
                          className="w-1 bg-saffron rounded-full"
                        />
                      ))}
                   </div>
                   <span className="font-black text-xs uppercase tracking-[0.2em]">Listening...</span>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Input Area */}
          <div className="p-4 sm:p-6 bg-white border-t border-indigo-light shrink-0 z-40">
            <div className="max-w-4xl mx-auto relative">
              <form onSubmit={handleSendMessage} className="relative group">
                <textarea
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) {
                      e.preventDefault()
                      handleSendMessage(e)
                    }
                  }}
                  placeholder="Type your doubt or scan a page..."
                  className="w-full pl-6 pr-40 py-5 bg-indigo-light/20 border-2 border-transparent focus:border-indigo focus:bg-white rounded-[2rem] outline-none resize-none min-h-[70px] max-h-[200px] font-bold text-indigo transition-all shadow-inner placeholder:text-indigo-mid/40"
                  rows={1}
                />
                <div className="absolute right-3 bottom-3 flex items-center gap-2">
                  <input type="file" ref={fileInputRef} onChange={handleImageUpload} className="hidden" accept="image/*" />
                  <button
                    type="button"
                    onClick={toggleMic}
                    className={`p-3 rounded-2xl transition-all duration-300 ${isListening ? 'bg-red-500 text-white animate-pulse' : 'text-indigo-mid hover:bg-indigo-light hover:text-indigo'}`}
                  >
                    <Mic className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="p-3 text-indigo-mid hover:bg-indigo-light hover:text-indigo rounded-2xl transition-all active:scale-90"
                  >
                    <ImageIcon className="w-6 h-6" />
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('/scan-solve')}
                    className="p-3 text-indigo-mid hover:bg-indigo-light hover:text-indigo rounded-2xl transition-all active:scale-90"
                  >
                    <Camera className="w-6 h-6" />
                  </button>
                  <button
                    type="submit"
                    disabled={!inputText.trim() || loading}
                    className="p-3.5 bg-indigo text-white rounded-2xl disabled:opacity-20 transition-all hover:bg-indigo-mid shadow-lg shadow-indigo/20 active:scale-95"
                  >
                    <Send className="w-6 h-6" />
                  </button>
                </div>
              </form>

              <div className="flex gap-3 mt-4 overflow-x-auto no-scrollbar pb-2">
                <div className="flex items-center gap-2 px-3 mr-2 bg-indigo-light/30 rounded-xl border border-indigo-light/50">
                   <Info className="w-3.5 h-3.5 text-indigo-mid" />
                   <span className="text-[10px] font-black text-indigo-mid uppercase whitespace-nowrap">Subjects</span>
                </div>
                {['Science', 'Maths', 'Social Science', 'English'].map(sub => (
                  <button
                    key={sub}
                    onClick={() => setSelectedSubject(sub)}
                    className={`px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all whitespace-nowrap shadow-sm border ${
                      selectedSubject === sub
                        ? 'bg-indigo text-white border-indigo shadow-lg scale-105'
                        : 'bg-white border-indigo-light/50 text-indigo-mid opacity-60 hover:opacity-100 hover:border-indigo'
                    }`}
                  >
                    {sub}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
