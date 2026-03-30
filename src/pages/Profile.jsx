import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card } from '../components/ui/Card'
import { Button } from '../components/ui/Button'
import { useAuthStore } from '../store/authStore'
import { supabase } from '../lib/supabaseClient'
import {
  Settings,
  Award,
  Flame,
  Trophy,
  Clock,
  BookOpen,
  ChevronRight,
  Camera,
  LogOut,
  Calendar,
  MapPin,
  School,
  Share2,
  Loader2,
  CheckCircle2,
  CreditCard,
  Copy,
  Check,
  Sparkles,
  X,
  ExternalLink,
  ShieldCheck
} from 'lucide-react'
import { Link } from 'react-router-dom'

const BADGES = [
  { id: 1, name: '7-Day Warrior', icon: '🔥', date: 'Feb 12, 2024', color: 'bg-orange-100 text-orange-600', description: 'Maintained a study streak for 7 consecutive days.' },
  { id: 2, name: 'Maths Master', icon: '📐', date: 'Jan 28, 2024', color: 'bg-blue-100 text-blue-600', description: 'Scored 95%+ in 5 mathematics assessments.' },
  { id: 3, name: 'Early Bird', icon: '🌅', date: 'Jan 15, 2024', color: 'bg-yellow-100 text-yellow-600', description: 'Completed a practice session before 7:00 AM.' },
  { id: 4, name: 'Doubt Crusher', icon: '🧠', date: 'Jan 02, 2024', color: 'bg-purple-100 text-purple-600', description: 'Resolved 50 doubts using VidyaPath AI Solver.' },
]

export default function Profile() {
  const { profile, setProfile } = useAuthStore()
  const [loading, setLoading] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [copied, setCopied] = useState(false)
  const [selectedBadge, setSelectedBadge] = useState(null)
  const [showManageModal, setShowManageModal] = useState(false)

  const referralCode = `VIDYAPATH_${(profile?.full_name?.split(' ')[0] || 'STUDENT').toUpperCase()}`

  const handleCopy = () => {
    navigator.clipboard.writeText(referralCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const handleSubscriptionAction = async () => {
    if (profile?.subscription_tier === 'pro') {
      setShowManageModal(true)
      return
    }

    setLoading(true)
    setTimeout(async () => {
      try {
        const { data, error } = await supabase
          .from('profiles')
          .update({ subscription_tier: 'pro' })
          .eq('id', profile?.id || 'demo-user')
          .select()
          .single()

        if (!error && data) {
          setProfile(data)
        } else {
          setProfile({ ...profile, subscription_tier: 'pro' })
        }

        setShowSuccess(true)
        setTimeout(() => setShowSuccess(false), 3000)
      } catch (err) {
        console.error("Subscription update failed", err)
      } finally {
        setLoading(false)
      }
    }, 1500)
  }

  return (
    <div className="p-4 sm:p-6 max-w-5xl mx-auto pb-24 lg:pb-8 font-body selection:bg-indigo selection:text-white relative">
      {/* Header / Cover */}
      <div className="relative mb-24">
        <div className="h-40 sm:h-56 bg-gradient-to-br from-indigo via-indigo-mid to-indigo rounded-[2.5rem] relative overflow-hidden shadow-2xl">
           <div className="absolute inset-0 opacity-10 bg-[url('https://www.transparenttextures.com/patterns/cubes.png')]" />
           <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-t from-black/40 to-transparent" />

           {/* Actions over banner */}
           <div className="absolute top-6 right-6 flex gap-3 z-20">
              <Link to="/settings">
                <button className="p-3 bg-white/10 border border-white/20 text-white rounded-2xl hover:bg-white/20 backdrop-blur-xl transition-all shadow-lg active:scale-95">
                  <Settings className="w-5 h-5" />
                </button>
              </Link>
              <button className="p-3 bg-white/10 border border-white/20 text-white rounded-2xl hover:bg-white/20 backdrop-blur-xl transition-all shadow-lg active:scale-95">
                <Share2 className="w-5 h-5" />
              </button>
           </div>

           {/* User Name on Banner for better visibility */}
           <div className="absolute bottom-8 left-40 sm:left-48 pr-6 z-10">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-3">
                  <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight drop-shadow-md">
                    {profile?.full_name || 'Avishkar Kale'}
                  </h1>
                  {profile?.subscription_tier === 'pro' && (
                    <div className="bg-saffron text-white text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-widest shadow-xl flex items-center gap-1.5 border border-white/20 animate-pulse">
                      <ShieldCheck className="w-3.5 h-3.5" /> Pro
                    </div>
                  )}
                </div>
                <div className="flex items-center gap-2 text-white/80 font-bold text-xs sm:text-sm drop-shadow-sm">
                  <School className="w-4 h-4 text-saffron" /> {profile?.school_name || 'VidyaPath Academy'}
                </div>
              </div>
           </div>
        </div>

        {/* Profile Picture overlapping the edge */}
        <div className="absolute -bottom-12 left-8 z-20">
          <div className="relative group">
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-[2.5rem] bg-white border-[6px] border-cream shadow-2xl overflow-hidden ring-1 ring-black/5">
               {profile?.avatar_url ? (
                 <img src={profile.avatar_url} alt="Profile" className="w-full h-full object-cover" />
               ) : (
                 <div className="w-full h-full bg-indigo-light flex items-center justify-center text-4xl sm:text-5xl font-black text-indigo uppercase">
                   {profile?.full_name?.charAt(0) || 'A'}
                 </div>
               )}
            </div>
            <button className="absolute bottom-2 right-2 p-2.5 bg-saffron text-white rounded-2xl shadow-xl hover:scale-110 transition-all border-4 border-white hover:bg-saffron-mid active:scale-95">
              <Camera className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column: Stats & Info */}
        <div className="lg:col-span-1 space-y-6 pt-4 sm:pt-0">
          <Card className="p-6 border-indigo-light/50 shadow-sm rounded-[2rem]">
            <h3 className="font-black text-indigo mb-6 flex items-center gap-2 uppercase text-[10px] tracking-[0.2em] opacity-40">
              <Calendar className="w-4 h-4" /> Activity Stats
            </h3>
            <div className="space-y-4">
              {[
                { label: 'Total Gyaan Points', value: profile?.gyaan_points || '1,240', icon: Trophy, color: 'text-yellow-500' },
                { label: 'Current Streak', value: `${profile?.streak_days || 12} Days`, icon: Flame, color: 'text-orange-500' },
                { label: 'Time Studied', value: '42h 15m', icon: Clock, color: 'text-blue-500' },
                { label: 'Chapters Done', value: '18', icon: BookOpen, color: 'text-green-500' },
              ].map((stat, i) => (
                <div key={i} className="flex items-center justify-between p-4 rounded-2xl bg-indigo-light/20 border border-indigo-light/10 group cursor-default hover:bg-indigo-light/30 transition-all">
                  <div className="flex items-center gap-3">
                    <stat.icon className={`w-5 h-5 ${stat.color} group-hover:scale-110 transition-transform`} />
                    <span className="text-xs font-bold text-indigo-mid uppercase tracking-tight">{stat.label}</span>
                  </div>
                  <span className="text-sm font-black text-indigo">{stat.value}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6 border-indigo-light/50 shadow-sm rounded-[2rem]">
            <h3 className="font-black text-indigo mb-4 uppercase text-[10px] tracking-[0.2em] opacity-40">About Me</h3>
            <div className="space-y-4 text-sm font-bold text-indigo-mid">
               <div className="flex items-center gap-3">
                 <MapPin className="w-4 h-4 opacity-30 text-saffron" />
                 <span>{profile?.city || 'Mumbai'}, India</span>
               </div>
               <div className="flex items-center gap-3">
                 <Award className="w-4 h-4 opacity-30 text-saffron" />
                 <span>Class {profile?.class_standard || 10}, {profile?.board || 'CBSE'} Board</span>
               </div>
               <div className="pt-4 border-t border-indigo-light/50">
                  <p className="text-xs opacity-60 italic leading-relaxed font-medium">
                    "Consistent effort is the key to mastering complex concepts. Currently focusing on Science and Maths."
                  </p>
               </div>
            </div>
          </Card>
        </div>

        {/* Right Column: Badges & Subscription */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6 border-indigo-light/50 shadow-sm overflow-hidden rounded-[2.5rem]">
            <div className="flex justify-between items-center mb-6 px-2">
              <h3 className="font-black text-indigo flex items-center gap-2 uppercase text-[10px] tracking-[0.2em] opacity-40">
                <Award className="w-4 h-4" /> My Achievements
              </h3>
              <button className="text-saffron font-black text-[10px] hover:underline uppercase tracking-widest">View All</button>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {BADGES.map((badge) => (
                <motion.div
                  key={badge.id}
                  whileHover={{ y: -5 }}
                  onClick={() => setSelectedBadge(badge)}
                  className="text-center group cursor-pointer"
                >
                  <div className={`w-16 h-16 sm:w-20 sm:h-20 mx-auto rounded-[1.5rem] ${badge.color} flex items-center justify-center text-3xl sm:text-4xl mb-3 shadow-lg group-hover:shadow-2xl transition-all group-active:scale-95 border border-white/50`}>
                    {badge.icon}
                  </div>
                  <p className="text-[10px] font-black text-indigo leading-tight mb-1 uppercase tracking-tighter">{badge.name}</p>
                  <p className="text-[8px] text-indigo-mid opacity-50 font-black uppercase tracking-widest">{badge.date}</p>
                </motion.div>
              ))}
            </div>
          </Card>

          {/* SUBSCRIPTION STATUS */}
          <Card className="p-6 border-indigo-light/50 shadow-sm rounded-[2.5rem]">
            <h3 className="font-black text-indigo mb-6 flex items-center gap-2 uppercase text-[10px] tracking-[0.2em] opacity-40 px-2">
              <CreditCard className="w-4 h-4" /> Subscription Status
            </h3>
            <div className={`p-6 rounded-[2rem] border-2 transition-all duration-500 relative overflow-hidden ${profile?.subscription_tier === 'pro' ? 'border-saffron bg-saffron/5 shadow-inner' : 'border-indigo-light bg-indigo-light/10'}`}>
               <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6 relative z-10">
                  <div className="flex-1">
                    <h4 className="text-2xl font-black text-indigo uppercase tracking-tighter flex items-center gap-2">
                       {profile?.subscription_tier === 'pro' ? 'PRO PLAN' : 'FREE PLAN'}
                       {profile?.subscription_tier === 'pro' && <CheckCircle2 className="w-6 h-6 text-saffron fill-white" />}
                    </h4>
                    <p className="text-sm text-indigo-mid opacity-70 mt-1 font-bold leading-relaxed max-w-sm">
                      {profile?.subscription_tier === 'pro'
                        ? 'Unlimited access to all AI features, 22 languages, offline content, and mock tests.'
                        : 'Upgrade to Student Pro for ₹99/month to unlock AI Doubt Solver and Mock Exams.'}
                    </p>
                  </div>
                  <div className="w-full sm:w-auto">
                    <Button
                      onClick={handleSubscriptionAction}
                      disabled={loading}
                      variant={profile?.subscription_tier === 'pro' ? 'outline' : 'secondary'}
                      className={`w-full sm:px-8 py-4 whitespace-nowrap h-14 rounded-2xl shadow-lg flex items-center justify-center gap-2 min-w-[160px] font-black uppercase text-xs tracking-widest transition-all ${profile?.subscription_tier === 'pro' ? 'border-indigo-light bg-white text-indigo hover:bg-indigo-light/20' : ''}`}
                    >
                       {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : (
                         profile?.subscription_tier === 'pro' ? 'Manage Plan' : 'Upgrade Now'
                       )}
                    </Button>
                  </div>
               </div>
               {profile?.subscription_tier === 'pro' && (
                 <div className="absolute top-0 right-0 w-32 h-32 bg-saffron/10 rounded-full -mr-16 -mt-16 blur-2xl" />
               )}
            </div>

            <AnimatePresence>
              {showSuccess && (
                <motion.div
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className="mt-4 p-4 bg-green-50 text-green rounded-2xl text-center text-xs font-black uppercase tracking-widest border border-green-100 flex items-center justify-center gap-2"
                >
                  <Sparkles className="w-4 h-4" /> Payment Successful! Welcome Pro.
                </motion.div>
              )}
            </AnimatePresence>
          </Card>

          <Card className="p-8 bg-indigo text-white border-none overflow-hidden relative shadow-2xl group rounded-[2.5rem]">
             <div className="relative z-10">
               <h3 className="text-xl font-black mb-2 tracking-tight uppercase tracking-[0.1em]">Invite Friends</h3>
               <p className="text-indigo-light text-sm mb-8 max-w-sm font-bold leading-relaxed opacity-80">
                 Help your friends study better! You both get 100 Gyaan Points when they join VidyaPath.
               </p>
               <div className="flex flex-col sm:flex-row gap-3 max-w-md">
                  <div className="flex-1 bg-white/10 backdrop-blur-md rounded-2xl px-5 py-4 text-xs font-black flex items-center justify-between border border-white/10 group-hover:bg-white/20 transition-all overflow-hidden tracking-widest">
                    <span className="truncate">{referralCode}</span>
                    <Sparkles className="w-4 h-4 text-saffron shrink-0 ml-2" />
                  </div>
                  <Button
                    onClick={handleCopy}
                    variant="secondary"
                    className={`px-8 py-4 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-2 h-14 min-w-[120px] font-black uppercase text-xs tracking-widest ${copied ? 'bg-green hover:bg-green scale-95 shadow-green/20' : 'shadow-saffron/20'}`}
                  >
                    {copied ? (
                      <>
                        <Check className="w-4 h-4" />
                        Copied!
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4" />
                        Copy
                      </>
                    )}
                  </Button>
               </div>
             </div>
             <div className="absolute -right-10 -bottom-10 w-48 h-48 bg-saffron/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
             <div className="absolute left-1/2 top-0 w-32 h-32 bg-white/5 rounded-full -mt-16 blur-2xl group-hover:scale-150 transition-transform duration-700" />
          </Card>
        </div>
      </div>

      {/* MODAL: Achievement Detail */}
      <AnimatePresence>
        {selectedBadge && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelectedBadge(null)} className="absolute inset-0 bg-indigo/90 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="relative w-full max-w-sm bg-white rounded-[2.5rem] p-8 text-center shadow-3xl">
               <button onClick={() => setSelectedBadge(null)} className="absolute top-4 right-4 p-2 text-indigo-mid hover:bg-indigo-light rounded-full transition-all"><X className="w-5 h-5" /></button>
               <div className={`w-24 h-24 mx-auto rounded-[2rem] ${selectedBadge.color} flex items-center justify-center text-5xl mb-6 shadow-2xl border-4 border-cream`}>{selectedBadge.icon}</div>
               <h3 className="text-2xl font-black text-indigo mb-2 uppercase tracking-tighter">{selectedBadge.name}</h3>
               <p className="text-xs font-black text-saffron uppercase tracking-[0.2em] mb-6">Earned on {selectedBadge.date}</p>
               <p className="text-sm font-bold text-indigo-mid opacity-70 leading-relaxed mb-8">{selectedBadge.description}</p>
               <Button onClick={() => setSelectedBadge(null)} className="w-full py-4 rounded-2xl shadow-xl">Awesome!</Button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* MODAL: Manage Plan */}
      <AnimatePresence>
        {showManageModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowManageModal(false)} className="absolute inset-0 bg-indigo/90 backdrop-blur-sm" />
            <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="relative w-full max-w-md bg-white rounded-[2.5rem] p-8 shadow-3xl">
               <div className="flex justify-between items-center mb-8">
                  <h3 className="text-xl font-black text-indigo uppercase tracking-tighter">Subscription Details</h3>
                  <button onClick={() => setShowManageModal(false)} className="p-2 text-indigo-mid hover:bg-indigo-light rounded-full transition-all"><X className="w-5 h-5" /></button>
               </div>
               <div className="bg-indigo-light/30 p-6 rounded-[2rem] mb-8 border border-indigo-light">
                  <div className="flex items-center gap-4 mb-4">
                     <div className="w-12 h-12 bg-saffron rounded-2xl flex items-center justify-center shadow-lg border-2 border-white"><ShieldCheck className="w-6 h-6 text-white" /></div>
                     <div>
                        <p className="text-xs font-black text-indigo-mid uppercase tracking-widest opacity-50 leading-none mb-1">Active Plan</p>
                        <p className="text-lg font-black text-indigo">VidyaPath Student Pro</p>
                     </div>
                  </div>
                  <div className="pt-4 border-t border-indigo-light/50 space-y-3">
                     <div className="flex justify-between text-xs font-bold"><span className="text-indigo-mid">Status</span><span className="text-green uppercase">Active</span></div>
                     <div className="flex justify-between text-xs font-bold"><span className="text-indigo-mid">Billing Cycle</span><span className="text-indigo">Monthly</span></div>
                     <div className="flex justify-between text-xs font-bold"><span className="text-indigo-mid">Next Renewal</span><span className="text-indigo">24 Apr, 2024</span></div>
                  </div>
               </div>
               <div className="space-y-3">
                  <Button variant="outline" className="w-full flex items-center justify-center gap-2 border-indigo-light py-4 h-14 rounded-2xl font-black uppercase text-[10px] tracking-widest transition-all hover:bg-indigo hover:text-white"><ExternalLink className="w-4 h-4" /> Billing Invoices</Button>
                  <button className="w-full py-4 text-red-500 font-black uppercase text-[10px] tracking-[0.2em] hover:bg-red-50 rounded-2xl transition-all mt-4">Cancel Subscription</button>
               </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
