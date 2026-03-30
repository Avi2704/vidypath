import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { useAuthStore } from '../store/authStore'
import {
  User,
  Bell,
  Languages,
  Moon,
  Lock,
  Shield,
  Download,
  ChevronRight,
  LogOut,
  Globe,
  Smartphone,
  Mail,
  HelpCircle,
  MessageSquare
} from 'lucide-react'
import { supabase } from '../lib/supabaseClient'

export default function Settings() {
  const { profile, signOut } = useAuthStore()
  const [darkMode, setDarkMode] = useState(false)

  const handleLogout = async () => {
    await supabase.auth.signOut()
    signOut()
  }

  const sections = [
    {
      title: 'Account Settings',
      items: [
        { icon: User, label: 'Edit Profile', value: profile?.full_name, path: '/profile' },
        { icon: Lock, label: 'Change Password', path: '#' },
        { icon: Mail, label: 'Email Notifications', value: 'On', toggle: true },
      ]
    },
    {
      title: 'Learning Preferences',
      items: [
        { icon: Languages, label: 'Learning Language', value: profile?.language_pref || 'English' },
        { icon: Globe, label: 'App Language', value: 'English' },
        { icon: Download, label: 'Download Manager', value: '1.2 GB used' },
      ]
    },
    {
      title: 'App Settings',
      items: [
        { icon: Moon, label: 'Dark Mode', toggle: true, active: darkMode, onToggle: () => setDarkMode(!darkMode) },
        { icon: Bell, label: 'Push Notifications', toggle: true, active: true },
        { icon: Smartphone, label: 'Offline Mode', toggle: true, active: false },
      ]
    },
    {
      title: 'Support & Legal',
      items: [
        { icon: HelpCircle, label: 'Help Center', path: '#' },
        { icon: MessageSquare, label: 'Contact Support', path: '#' },
        { icon: Shield, label: 'Privacy Policy', path: '#' },
      ]
    }
  ]

  return (
    <div className="p-4 sm:p-6 max-w-3xl mx-auto pb-24 lg:pb-8">
      <header className="mb-8">
        <h1 className="text-3xl font-extrabold text-indigo mb-2">Settings</h1>
        <p className="text-indigo-mid opacity-70 font-medium">Manage your account and preferences.</p>
      </header>

      <div className="space-y-8">
        {sections.map((section, i) => (
          <div key={i}>
            <h3 className="text-xs font-black text-indigo-mid opacity-40 uppercase tracking-widest mb-4 ml-2">
              {section.title}
            </h3>
            <Card className="p-0 overflow-hidden divide-y divide-indigo-light">
              {section.items.map((item, j) => (
                <div key={j} className="flex items-center justify-between p-4 hover:bg-indigo-light/10 transition-all cursor-pointer">
                  <div className="flex items-center gap-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-light/30 flex items-center justify-center text-indigo">
                       <item.icon className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-indigo">{item.label}</p>
                      {item.value && <p className="text-[10px] font-bold text-indigo-mid opacity-50 uppercase">{item.value}</p>}
                    </div>
                  </div>
                  {item.toggle ? (
                    <button
                      onClick={item.onToggle}
                      className={`w-12 h-6 rounded-full relative transition-all ${item.active ? 'bg-indigo' : 'bg-indigo-light'}`}
                    >
                      <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${item.active ? 'left-7' : 'left-1'}`} />
                    </button>
                  ) : (
                    <ChevronRight className="w-5 h-5 text-indigo-mid opacity-30" />
                  )}
                </div>
              ))}
            </Card>
          </div>
        ))}

        <div className="pt-4">
           <Button
            variant="outline"
            onClick={handleLogout}
            className="w-full py-4 border-red-100 text-red-500 hover:bg-red-50 flex items-center justify-center gap-2"
           >
             <LogOut className="w-5 h-5" /> Logout from VidyaPath
           </Button>
           <p className="text-center mt-6 text-[10px] font-bold text-indigo-mid opacity-30 uppercase tracking-widest">
             Version 1.0.4 (Production)
           </p>
        </div>
      </div>
    </div>
  )
}
