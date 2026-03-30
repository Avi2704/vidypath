import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Home, BookOpen, MessageSquare, Layout, User, Settings, LogOut, Trophy, Award, ShieldCheck } from 'lucide-react'
import { useAuthStore } from '../../store/authStore'
import { supabase } from '../../lib/supabaseClient'

const NAV_ITEMS = [
  { icon: Home, label: 'Dashboard', path: '/dashboard' },
  { icon: BookOpen, label: 'My Subjects', path: '/subjects' },
  { icon: MessageSquare, label: 'Doubt AI Solver', path: '/doubt-solver' },
  { icon: Layout, label: 'Tests & Mock Exams', path: '/tests' },
  { icon: Trophy, label: 'Leaderboard', path: '/leaderboard' },
  { icon: Award, label: 'My Badges', path: '/profile' },
]

export default function Sidebar() {
  const location = useLocation()
  const navigate = useNavigate()
  const { profile, signOut } = useAuthStore()

  const handleLogout = async () => {
    try {
      await supabase.auth.signOut()
      signOut() // Clear Zustand store
      navigate('/login')
    } catch (error) {
      console.error('Logout error:', error)
      signOut() // Force clear state anyway
      navigate('/login')
    }
  }

  return (
    <div className="hidden lg:flex flex-col w-64 bg-white border-r border-indigo-light h-screen fixed left-0 top-0 z-50">
      <div className="p-8">
        <Link to="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-indigo rounded-lg flex items-center justify-center">
            <span className="text-white font-black text-sm">V</span>
          </div>
          <h1 className="text-2xl font-extrabold text-indigo tracking-tight">VidyaPath</h1>
        </Link>
        <p className="text-[10px] font-bold text-saffron uppercase tracking-widest mt-1">AI-Powered Learning</p>
      </div>

      <nav className="flex-1 px-4 space-y-1">
        {profile?.role === 'admin' && (
          <Link
            to="/admin"
            className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold mb-4 transition-all ${
              location.pathname.startsWith('/admin')
                ? 'bg-saffron text-white shadow-lg shadow-saffron/20'
                : 'text-saffron bg-saffron/5 hover:bg-saffron/10'
            }`}
          >
            <ShieldCheck className="w-5 h-5" />
            Admin Panel
          </Link>
        )}

        {NAV_ITEMS.map((item) => {
          const isActive = location.pathname === item.path
          const Icon = item.icon

          return (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                isActive
                  ? 'bg-indigo text-white shadow-lg shadow-indigo/20'
                  : 'text-indigo-mid opacity-60 hover:opacity-100 hover:bg-indigo-light/50'
              }`}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      <div className="p-4 mt-auto space-y-4">
        {profile?.subscription_tier === 'free' && profile?.role !== 'admin' && (
          <div className="bg-gradient-to-br from-saffron to-orange-500 rounded-2xl p-4 text-white shadow-lg shadow-saffron/20">
            <h4 className="font-extrabold text-sm mb-1">Upgrade to PRO</h4>
            <p className="text-[10px] opacity-90 mb-3">Get unlimited AI doubts & mock tests.</p>
            <button className="w-full py-2 bg-white text-saffron rounded-lg text-xs font-bold hover:bg-indigo-light transition-all">
              Go Pro for ₹99
            </button>
          </div>
        )}

        <div className="pt-4 border-t border-indigo-light space-y-1">
          <Link to="/settings" className={`flex items-center gap-3 px-4 py-2 rounded-lg font-bold text-sm transition-all ${location.pathname === '/settings' ? 'bg-indigo-light text-indigo' : 'text-indigo-mid opacity-60 hover:opacity-100'}`}>
            <Settings className="w-4 h-4" />
            Settings
          </Link>
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 px-4 py-2 text-red-500 opacity-60 hover:opacity-100 font-bold text-sm w-full text-left"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </div>
    </div>
  )
}
