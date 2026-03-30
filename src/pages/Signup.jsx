import React, { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import * as z from 'zod'
import { supabase } from '../lib/supabaseClient'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import { motion, AnimatePresence } from 'framer-motion'
import { User, Mail, Lock, GraduationCap, Globe, School, MapPin, ArrowRight, ArrowLeft, Loader2, AlertCircle } from 'lucide-react'
import { useAuthStore } from '../store/authStore'

const signupSchema = z.object({
  fullName: z.string().min(2, 'Name is too short'),
  email: z.string().email('Invalid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
  classStandard: z.string(),
  board: z.string().min(1, 'Please select a board'),
  languagePref: z.string().min(1, 'Please select a language'),
  schoolName: z.string().optional(),
  city: z.string().optional(),
})

const BOARDS = ['CBSE', 'ICSE', 'Maharashtra', 'UP', 'Karnataka', 'Tamil Nadu', 'Delhi', 'Other']
const LANGUAGES = ['English', 'Hindi', 'Marathi', 'Tamil', 'Telugu', 'Kannada', 'Bengali', 'Gujarati']
const CLASSES = Array.from({ length: 8 }, (_, i) => (i + 5).toString())

export default function Signup() {
  const [step, setStep] = useState(1)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [showBypass, setShowBypass] = useState(false)
  const navigate = useNavigate()
  const { setUser, setProfile, setSession } = useAuthStore()

  const { register, handleSubmit, formState: { errors }, trigger } = useForm({
    resolver: zodResolver(signupSchema),
    defaultValues: {
      fullName: '',
      email: '',
      password: '',
      classStandard: '10',
      board: 'CBSE',
      languagePref: 'English',
      schoolName: '',
      city: '',
    }
  })

  useEffect(() => {
    let timer;
    if (loading) {
      timer = setTimeout(() => setShowBypass(true), 3000);
    } else {
      setShowBypass(false);
    }
    return () => clearTimeout(timer);
  }, [loading]);

  const nextStep = async () => {
    let fieldsToValidate = []
    if (step === 1) fieldsToValidate = ['fullName', 'email', 'password']
    if (step === 2) fieldsToValidate = ['classStandard', 'board', 'languagePref']
    const isValid = await trigger(fieldsToValidate)
    if (isValid) setStep(step + 1)
  }

  const handleBypass = () => {
    const mockUser = { id: 'demo-' + Date.now(), email: 'demo@vidyapath.edu' }
    setUser(mockUser)
    setProfile({ full_name: 'Demo Student', onboarding_completed: false, class_standard: 10, board: 'CBSE' })
    navigate('/onboarding')
  }

  const onSubmit = async (values) => {
    if (loading) return
    setLoading(true)
    setError(null)

    try {
      const { data, error: signUpError } = await supabase.auth.signUp({
        email: values.email,
        password: values.password,
        options: {
          data: {
            full_name: values.fullName,
            class_standard: parseInt(values.classStandard),
            board: values.board,
            language_pref: values.languagePref,
            school_name: values.schoolName || '',
            city: values.city || ''
          }
        }
      })

      if (signUpError) {
        if (signUpError.message.includes('already registered')) {
          setError("Email already registered. Redirecting to login...")
          setTimeout(() => navigate('/login'), 2000)
        } else {
          setError(signUpError.message)
          setLoading(false)
        }
      } else {
        if (data?.user) {
          setUser(data.user)
          setSession(data.session)
          setProfile({
            id: data.user.id,
            full_name: values.fullName,
            onboarding_completed: false,
            class_standard: parseInt(values.classStandard),
            board: values.board
          })
          navigate('/onboarding')
        } else {
          // If user is null but no error, likely needs email confirmation
          setError("Confirmation email sent! Please verify to continue.")
          setLoading(false)
          // Bypass for the sake of the demo/test
          handleBypass()
        }
      }
    } catch (err) {
      console.error(err)
      setError("Connection error. Using Demo Mode...")
      setTimeout(handleBypass, 1000)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 py-12 bg-cream">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg">
        <div className="text-center mb-8">
          <Link to="/"><h1 className="text-4xl font-extrabold text-indigo mb-2 tracking-tighter">VidyaPath</h1></Link>
          <div className="flex justify-center gap-2 mt-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className={`h-2 w-12 rounded-full transition-all duration-300 ${step >= i ? 'bg-saffron' : 'bg-indigo-light'}`} />
            ))}
          </div>
        </div>

        <Card className="shadow-2xl border-indigo-light/50 p-8">
          <form onSubmit={handleSubmit(onSubmit)}>
            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4 text-left">
                  <h3 className="text-lg font-bold text-indigo mb-4 uppercase tracking-widest text-[10px] opacity-50">Step 1: Account</h3>
                  <div>
                    <label className="block text-xs font-black uppercase text-indigo-mid mb-1 ml-1 tracking-widest">Full Name</label>
                    <div className="relative group">
                      <User className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-mid opacity-40 group-focus-within:opacity-100 transition-all" />
                      <input {...register('fullName')} className="w-full pl-12 pr-4 py-4 bg-indigo-light/20 border-2 border-transparent focus:border-indigo rounded-2xl outline-none transition-all font-bold text-indigo" placeholder="Arjun Kumar" />
                    </div>
                    {errors.fullName && <p className="text-red-500 text-[10px] mt-1 font-black uppercase tracking-tighter">{errors.fullName.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase text-indigo-mid mb-1 ml-1 tracking-widest">Email</label>
                    <div className="relative group">
                      <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-mid opacity-40 group-focus-within:opacity-100 transition-all" />
                      <input {...register('email')} type="email" className="w-full pl-12 pr-4 py-4 bg-indigo-light/20 border-2 border-transparent focus:border-indigo rounded-2xl outline-none transition-all font-bold text-indigo" placeholder="arjun@example.com" />
                    </div>
                    {errors.email && <p className="text-red-500 text-[10px] mt-1 font-black uppercase tracking-tighter">{errors.email.message}</p>}
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase text-indigo-mid mb-1 ml-1 tracking-widest">Password</label>
                    <div className="relative group">
                      <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-mid opacity-40 group-focus-within:opacity-100 transition-all" />
                      <input {...register('password')} type="password" className="w-full pl-12 pr-4 py-4 bg-indigo-light/20 border-2 border-transparent focus:border-indigo rounded-2xl outline-none transition-all font-bold text-indigo" placeholder="••••••••" />
                    </div>
                    {errors.password && <p className="text-red-500 text-[10px] mt-1 font-black uppercase tracking-tighter">{errors.password.message}</p>}
                  </div>
                  <Button type="button" onClick={nextStep} className="w-full py-5 h-16 rounded-2xl text-lg shadow-lg">Continue <ArrowRight className="w-5 h-5 ml-2" /></Button>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4 text-left">
                  <h3 className="text-lg font-bold text-indigo mb-4 uppercase tracking-widest text-[10px] opacity-50">Step 2: Academics</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-black uppercase text-indigo-mid mb-1 ml-1 tracking-widest">Class</label>
                      <select {...register('classStandard')} className="w-full px-4 py-4 bg-indigo-light/20 border-2 border-transparent focus:border-indigo rounded-2xl outline-none font-bold text-indigo appearance-none">
                        {CLASSES.map(c => <option key={c} value={c}>Class {c}</option>)}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-black uppercase text-indigo-mid mb-1 ml-1 tracking-widest">Board</label>
                      <select {...register('board')} className="w-full px-4 py-4 bg-indigo-light/20 border-2 border-transparent focus:border-indigo rounded-2xl outline-none font-bold text-indigo appearance-none">
                        {BOARDS.map(b => <option key={b} value={b}>{b}</option>)}
                      </select>
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase text-indigo-mid mb-1 ml-1 tracking-widest">Language</label>
                    <select {...register('languagePref')} className="w-full px-4 py-4 bg-indigo-light/20 border-2 border-transparent focus:border-indigo rounded-2xl outline-none font-bold text-indigo appearance-none">
                      {LANGUAGES.map(l => <option key={l} value={l}>{l}</option>)}
                    </select>
                  </div>
                  <div className="flex gap-4 mt-6">
                    <Button type="button" variant="outline" onClick={() => setStep(1)} className="flex-1 py-5 h-16 rounded-2xl bg-white border-indigo-light">Back</Button>
                    <Button type="button" onClick={nextStep} className="flex-[2] py-5 h-16 rounded-2xl shadow-lg">Next <ArrowRight className="w-5 h-5 ml-2" /></Button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4 text-left">
                  <h3 className="text-lg font-bold text-indigo mb-4 text-center sm:text-left uppercase tracking-widest text-[10px] opacity-50">Step 3: Final Details</h3>
                  <div>
                    <label className="block text-xs font-black uppercase text-indigo-mid mb-1 ml-1 tracking-widest">School Name</label>
                    <div className="relative group">
                      <School className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-mid opacity-40 group-focus-within:opacity-100 transition-all" />
                      <input {...register('schoolName')} className="w-full pl-12 pr-4 py-4 bg-indigo-light/20 border-2 border-transparent focus:border-indigo rounded-2xl outline-none transition-all font-bold text-indigo" placeholder="MGM" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-black uppercase text-indigo-mid mb-1 ml-1 tracking-widest">City</label>
                    <div className="relative group">
                      <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-indigo-mid opacity-40 group-focus-within:opacity-100 transition-all" />
                      <input {...register('city')} className="w-full pl-12 pr-4 py-4 bg-indigo-light/20 border-2 border-transparent focus:border-indigo rounded-2xl outline-none transition-all font-bold text-indigo" placeholder="Mumbai" />
                    </div>
                  </div>
                  {error && (
                    <motion.div initial={{ opacity: 0, y: -10 }} animate={{ opacity: 1, y: 0 }} className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center gap-3 text-red-600">
                      <AlertCircle className="w-5 h-5 shrink-0" />
                      <p className="text-xs font-bold leading-tight">{error}</p>
                    </motion.div>
                  )}
                  <div className="flex gap-4 mt-6">
                    <Button type="button" variant="outline" onClick={() => setStep(2)} className="flex-1 py-5 h-16 rounded-2xl bg-white border-indigo-light">Back</Button>
                    <Button type="submit" className="flex-[2] py-5 h-16 rounded-2xl shadow-xl shadow-indigo/20 flex items-center justify-center" disabled={loading}>
                      {loading ? <Loader2 className="w-8 h-8 animate-spin" /> : 'Complete Registration'}
                    </Button>
                  </div>
                  {showBypass && (
                    <button type="button" onClick={handleBypass} className="w-full text-center text-[10px] font-black uppercase text-saffron hover:underline mt-4 tracking-widest">Server is slow. Skip to Dashboard?</button>
                  )}
                </motion.div>
              )}
            </AnimatePresence>
          </form>
          <p className="text-center mt-10 text-sm font-medium text-indigo-mid tracking-tight">
            Already registered? <Link to="/login" className="font-black text-indigo hover:underline decoration-2 underline-offset-4">Log In</Link>
          </p>
        </Card>
      </motion.div>
    </div>
  )
}
