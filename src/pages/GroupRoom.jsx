import React, { useState, useRef, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Send,
  Users,
  Mic,
  Image as ImageIcon,
  MoreVertical,
  ChevronLeft,
  Zap,
  ShieldCheck,
  Search,
  Bot,
  Plus
} from 'lucide-react'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { useAuthStore } from '../store/authStore'

export default function GroupRoom() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { profile } = useAuthStore()
  const [messages, setMessages] = useState([
    { id: 1, sender: 'Arjun', content: 'Hey guys, anyone solved the 3rd question in Exercise 2.2?', role: 'member' },
    { id: 2, sender: 'Priya', content: 'Yes! It involves using the quadratic formula.', role: 'member' },
    { id: 3, sender: 'VidyaPath AI', content: 'Tip: Ensure you identify a, b, and c correctly before substituting.', role: 'ai' },
  ])
  const [inputText, setInputText] = useState('')
  const messagesEndRef = useRef(null)

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" })
  }

  useEffect(() => {
    scrollToBottom()
  }, [messages])

  const handleSendMessage = (e) => {
    e.preventDefault()
    if (!inputText.trim()) return
    setMessages([...messages, {
      id: Date.now(),
      sender: profile?.full_name?.split(' ')[0] || 'Me',
      content: inputText,
      role: 'member'
    }])
    setInputText('')
  }

  return (
    <div className="flex flex-col h-[calc(100vh-64px)] lg:h-screen bg-cream">
      {/* Group Header */}
      <header className="p-4 bg-white border-b border-indigo-light flex justify-between items-center shrink-0 sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <button onClick={() => navigate('/study-groups')} className="p-2 hover:bg-indigo-light rounded-xl transition-all">
            <ChevronLeft className="w-5 h-5 text-indigo" />
          </button>
          <div className="w-10 h-10 rounded-xl bg-indigo text-white flex items-center justify-center text-lg font-bold">
            M
          </div>
          <div>
            <h1 className="text-sm font-extrabold text-indigo leading-none">Maths Warriors</h1>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-[8px] font-bold text-green uppercase tracking-widest flex items-center gap-1">
                <ShieldCheck className="w-2.5 h-2.5" /> AI Protected
              </span>
              <span className="text-[8px] font-bold text-indigo-mid opacity-40 uppercase tracking-widest">12 Members</span>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
           <button className="p-2 text-indigo-mid hover:text-indigo">
             <Search className="w-5 h-5" />
           </button>
           <button className="p-2 text-indigo-mid hover:text-indigo">
             <MoreVertical className="w-5 h-5" />
           </button>
        </div>
      </header>

      <div className="flex-1 flex overflow-hidden">
        {/* Chat Feed */}
        <main className="flex-1 flex flex-col bg-indigo-light/10 overflow-hidden">
           <div className="flex-1 overflow-y-auto p-4 space-y-6">
              {messages.map((msg) => (
                <div key={msg.id} className={`flex ${msg.sender === (profile?.full_name?.split(' ')[0] || 'Me') ? 'justify-end' : 'justify-start'}`}>
                   <div className={`max-w-[80%] ${msg.role === 'ai' ? 'w-full' : ''}`}>
                      {msg.role !== 'ai' && (
                        <p className={`text-[10px] font-bold text-indigo-mid opacity-50 mb-1 ${msg.sender === (profile?.full_name?.split(' ')[0] || 'Me') ? 'text-right' : 'text-left'}`}>
                          {msg.sender}
                        </p>
                      )}
                      <div className={`p-3 rounded-2xl shadow-sm ${
                        msg.role === 'ai'
                          ? 'bg-indigo text-white border-l-4 border-saffron flex items-start gap-3'
                          : msg.sender === (profile?.full_name?.split(' ')[0] || 'Me')
                            ? 'bg-indigo text-white'
                            : 'bg-white text-indigo'
                      }`}>
                         {msg.role === 'ai' && <Bot className="w-5 h-5 text-saffron shrink-0" />}
                         <p className="text-sm leading-relaxed">{msg.content}</p>
                      </div>
                   </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
           </div>

           {/* Quick Actions Bar */}
           <div className="px-4 py-2 flex gap-2 overflow-x-auto no-scrollbar bg-white/50 backdrop-blur-sm border-t border-indigo-light/30">
              <button className="px-3 py-1.5 rounded-full bg-indigo-light text-indigo text-[10px] font-bold whitespace-nowrap flex items-center gap-1.5">
                <Zap className="w-3 h-3 text-saffron" /> Ask Group AI
              </button>
              <button className="px-3 py-1.5 rounded-full bg-indigo-light text-indigo text-[10px] font-bold whitespace-nowrap flex items-center gap-1.5">
                <Plus className="w-3 h-3" /> Create Quiz
              </button>
              <button className="px-3 py-1.5 rounded-full bg-indigo-light text-indigo text-[10px] font-bold whitespace-nowrap flex items-center gap-1.5">
                <ImageIcon className="w-3 h-3" /> Share Photo
              </button>
           </div>

           {/* Input Bar */}
           <div className="p-4 bg-white border-t border-indigo-light shrink-0">
              <form onSubmit={handleSendMessage} className="relative max-w-4xl mx-auto">
                 <input
                  type="text"
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  placeholder="Type a message..."
                  className="w-full pl-4 pr-16 py-4 bg-indigo-light/30 border-none rounded-2xl outline-none text-indigo font-medium"
                 />
                 <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                    <button type="button" className="p-2 text-indigo-mid opacity-40">
                       <Mic className="w-5 h-5" />
                    </button>
                    <button
                      type="submit"
                      disabled={!inputText.trim()}
                      className="p-2 bg-indigo text-white rounded-xl disabled:opacity-30 transition-all"
                    >
                       <Send className="w-5 h-5" />
                    </button>
                 </div>
              </form>
           </div>
        </main>

        {/* Members Sidebar (Desktop) */}
        <aside className="hidden xl:block w-72 bg-white border-l border-indigo-light p-6">
           <h3 className="font-extrabold text-indigo mb-6 flex items-center gap-2">
             <Users className="w-4 h-4" /> Group Members
           </h3>
           <div className="space-y-4">
              {['Arjun', 'Priya', 'Rahul', 'Ananya', 'Ishaan'].map((name, i) => (
                <div key={i} className="flex items-center gap-3 group cursor-pointer">
                   <div className="w-10 h-10 rounded-xl bg-indigo-light flex items-center justify-center font-bold text-indigo relative">
                      {name.charAt(0)}
                      <div className="absolute -bottom-0.5 -right-0.5 w-3 h-3 bg-green border-2 border-white rounded-full" />
                   </div>
                   <div className="flex-1">
                      <p className="text-sm font-bold text-indigo">{name}</p>
                      <p className="text-[10px] text-indigo-mid opacity-50 uppercase font-bold">Class 10 • CBSE</p>
                   </div>
                </div>
              ))}
           </div>
        </aside>
      </div>
    </div>
  )
}
