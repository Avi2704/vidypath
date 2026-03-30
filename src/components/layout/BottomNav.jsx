import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Home, BookOpen, MessageSquare, Layout, User } from 'lucide-react'

const NAV_ITEMS = [
  { icon: Home, label: 'Home', path: '/dashboard' },
  { icon: BookOpen, label: 'Subjects', path: '/subjects' },
  { icon: MessageSquare, label: 'Doubt AI', path: '/doubt-solver', highlight: true },
  { icon: Layout, label: 'Tests', path: '/tests' },
  { icon: User, label: 'Profile', path: '/profile' },
]

export default function BottomNav() {
  const location = useLocation()

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-indigo-light px-2 pb-safe pt-2 flex justify-around items-center lg:hidden z-50">
      {NAV_ITEMS.map((item) => {
        const isActive = location.pathname === item.path
        const Icon = item.icon

        return (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center p-2 min-w-[64px] transition-all ${
              isActive ? 'text-indigo' : 'text-indigo-mid opacity-50'
            }`}
          >
            <div className={`p-1 rounded-xl ${item.highlight && !isActive ? 'bg-saffron/10 text-saffron' : ''} ${item.highlight && isActive ? 'bg-saffron text-white shadow-lg shadow-saffron/30' : ''}`}>
              <Icon className="w-6 h-6" />
            </div>
            <span className="text-[10px] font-bold mt-1">{item.label}</span>
          </Link>
        )
      })}
    </div>
  )
}
