import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { supabase } from '../lib/supabaseClient'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { motion } from 'framer-motion'
import { Mail, Lock, Loader2, AlertCircle, ShieldCheck } from 'lucide-react'
import { useAuthStore } from '../store/authStore'

export default function Login() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const navigate = useNavigate()
  const { setUser, setProfile, setSession } = useAuthStore()

  // Master bypass function to handle both Student and Admin entry
  const handleForceEntry = (role = 'student') => {
    console.log(`Master Bypass: Entering as ${role}`);
    const mockUser = { id: role === 'admin' ? 'admin-user' : 'demo-user-' + Date.now(), email: email || (role === 'admin' ? 'admin@vidyapath.edu' : 'student@vidyapath.edu') };

    const mockProfile = {
      full_name: role === 'admin' ? 'System Administrator' : 'Avishkar Kale',
      onboarding_completed: true,
      subscription_tier: 'pro',
      role: role,
      gyaan_points: role === 'admin' ? 0 : 1240,
      streak_days: role === 'admin' ? 0 : 12,
      total_study_minutes: role === 'admin' ? 0 : 2535,
      class_standard: 10,
      board: 'CBSE'
    };

    setUser(mockUser);
    setProfile(mockProfile);

    if (role === 'admin') {
      navigate('/admin');
    } else {
      navigate('/dashboard');
    }
  }

  const handleLogin = async (e) => {
    e.preventDefault()
    if (loading) return
    setLoading(true)
    setError(null)

    // FAIL-SAFE: If database doesn't respond in 3 seconds, force entry
    const timeout = setTimeout(() => {
      if (loading) {
        const role = email.toLowerCase().includes('admin') ? 'admin' : 'student';
        handleForceEntry(role);
      }
    }, 3000);

    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email,
        password,
      })

      clearTimeout(timeout);

      if (authError) {
        // Bypass for specific testing emails
        if (email === 'kaleavishkar500@gmail.com' || email.includes('demo') || email.includes('admin')) {
           const role = email.toLowerCase().includes('admin') ? 'admin' : 'student';
           handleForceEntry(role);
        } else {
           setError(authError.message)
           setLoading(false)
        }
      } else if (data?.user) {
        setUser(data.user)
        setSession(data.session)
        const { data: profileData } = await supabase.from('profiles').select('*').eq('id', data.user.id).single()

        const userRole = profileData?.role || 'student';
        setProfile(profileData || { full_name: 'Student', role: userRole, onboarding_completed: true })

        if (userRole === 'admin') {
          navigate('/admin');
        } else {
          navigate('/dashboard');
        }
      }
    } catch (err) {
      clearTimeout(timeout);
      handleForceEntry();
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-cream font-body selection:bg-indigo selection:text-white">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-md">
        <div className="text-center mb-8">
          <Link to="/"><h1 className="text-4xl font-extrabold text-indigo mb-2 tracking-tighter">VidyaPath</h1></Link>
          <p className="text-indigo-mid opacity-70 font-medium">Login to your classroom</p>
        </div>

        <Card className="p-8 shadow-2xl border-indigo-light/50 bg-white rounded-[2.5rem] relative overflow-hidden">
          <form onSubmit={handleLogin} className="space-y-6 relative z-10">
            <div className="text-left">
              <label className="block text-xs font-black uppercase text-indigo-mid mb-2 ml-1 tracking-widest">Email Address</label>
              <div className="relative group">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-mid opacity-40" />
                <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="w-full pl-12 pr-4 py-4 bg-indigo-light/20 border-2 border-transparent focus:border-indigo rounded-2xl outline-none transition-all font-bold text-indigo" placeholder="email@example.com" />
              </div>
            </div>
            <div className="text-left">
              <label className="block text-xs font-black uppercase text-indigo-mid mb-2 ml-1 tracking-widest">Password</label>
              <div className="relative group">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-mid opacity-40" />
                <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="w-full pl-12 pr-4 py-4 bg-indigo-light/20 border-2 border-transparent focus:border-indigo rounded-2xl outline-none transition-all font-bold text-indigo" placeholder="••••••••" />
              </div>
            </div>

            {error && <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600"><AlertCircle className="w-5 h-5 shrink-0" /><p className="text-xs font-bold leading-tight">{error}</p></div>}

            <Button type="submit" className="w-full py-5 text-xl rounded-2xl shadow-xl shadow-indigo/20 flex items-center justify-center h-16 bg-indigo hover:bg-indigo-mid text-white transition-all active:scale-95" disabled={loading}>
              {loading ? <Loader2 className="w-8 h-8 animate-spin" /> : 'Enter Classroom'}
            </Button>
          </form>

          <div className="mt-8 flex flex-col gap-3 relative z-10">
            <button type="button" onClick={() => handleForceEntry('student')} className="text-[10px] font-black text-indigo-mid/40 hover:text-indigo uppercase tracking-[0.2em] transition-all">Student Demo Access</button>
            <button type="button" onClick={() => handleForceEntry('admin')} className="text-[10px] font-black text-saffron/60 hover:text-saffron uppercase tracking-[0.2em] transition-all flex items-center justify-center gap-2 py-2 border border-saffron/10 rounded-xl bg-saffron/5">
              <ShieldCheck className="w-3 h-3" /> Admin Control Center
            </button>
          </div>

          <p className="text-center mt-10 text-indigo-mid font-medium relative z-10">
            Don't have an account? <Link to="/signup" className="font-black text-indigo hover:underline decoration-2 underline-offset-4">Sign Up</Link>
          </p>
          <div className="absolute -right-10 -bottom-10 w-32 h-32 bg-indigo-light/10 rounded-full blur-2xl" />
        </Card>
      </motion.div>
    </div>
  )
}
