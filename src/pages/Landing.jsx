import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { Button } from '../components/ui/Button'
import { Card } from '../components/ui/Card'
import {
  Sparkles,
  BookOpen,
  Target,
  Users,
  ShieldCheck,
  Zap,
  ArrowRight,
  Play,
  CheckCircle2,
  ChevronRight,
  Star,
  X,
  Smartphone,
  Globe,
  Award,
  Instagram,
  Twitter,
  Linkedin,
  Youtube
} from 'lucide-react'

export default function Landing() {
  const [showDemo, setShowDemo] = useState(false)
  const navigate = useNavigate()

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <div className="bg-cream overflow-x-hidden selection:bg-indigo selection:text-white">
      {/* Navbar */}
      <nav className="p-6 flex justify-between items-center max-w-7xl mx-auto sticky top-0 bg-cream/80 backdrop-blur-md z-50">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-indigo rounded-xl flex items-center justify-center">
            <span className="text-white font-black text-xl">V</span>
          </div>
          <h1 className="text-2xl font-extrabold text-indigo tracking-tighter">VidyaPath</h1>
        </div>
        <div className="hidden md:flex items-center gap-8">
          <button onClick={() => scrollToSection('features')} className="text-sm font-bold text-indigo-mid hover:text-indigo transition-all cursor-pointer">Features</button>
          <button onClick={() => scrollToSection('pricing')} className="text-sm font-bold text-indigo-mid hover:text-indigo transition-all cursor-pointer">Pricing</button>
          <button onClick={() => scrollToSection('testimonials')} className="text-sm font-bold text-indigo-mid hover:text-indigo transition-all cursor-pointer">Testimonials</button>
          <button onClick={() => scrollToSection('faq')} className="text-sm font-bold text-indigo-mid hover:text-indigo transition-all cursor-pointer">FAQ</button>
        </div>
        <div className="flex items-center gap-4">
          <Link to="/login" className="hidden sm:block text-sm font-bold text-indigo px-4 py-2 hover:bg-indigo-light rounded-xl transition-all">Log In</Link>
          <Link to="/signup">
            <Button size="sm" className="shadow-lg shadow-indigo/20">Get Started</Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="px-6 pt-12 pb-24 max-w-7xl mx-auto relative">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          <div className="flex-1 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 bg-saffron/10 text-saffron px-4 py-2 rounded-full mb-6 border border-saffron/20"
            >
              <Sparkles className="w-4 h-4" />
              <span className="text-[10px] font-black uppercase tracking-widest">India's Most Advanced AI Tutor</span>
            </motion.div>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl lg:text-7xl font-extrabold text-indigo mb-6 leading-[1.1] tracking-tight"
            >
              Master Your Syllabus with <span className="text-saffron">AI Precision</span>
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-indigo-mid opacity-70 mb-10 max-w-xl mx-auto lg:mx-0 font-medium leading-relaxed"
            >
              VidyaPath combines personalized study plans, instant AI doubt solving, and adaptive mock tests for Class 5-12 students.
              Built for CBSE, ICSE, and State Boards.
            </motion.p>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start"
            >
              <Button
                onClick={() => navigate('/signup')}
                className="px-10 py-5 text-xl rounded-2xl shadow-xl shadow-indigo/20 flex items-center gap-3 group"
              >
                Start Learning Free
                <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                variant="outline"
                onClick={() => setShowDemo(true)}
                className="px-10 py-5 text-xl rounded-2xl flex items-center gap-3 bg-white border-indigo-light"
              >
                <Play className="w-5 h-5 fill-current" /> Watch Demo
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="mt-12 flex items-center gap-6 justify-center lg:justify-start"
            >
               <div className="flex -space-x-3">
                  {[1, 2, 3, 4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-4 border-cream bg-indigo-light flex items-center justify-center text-xs font-bold text-indigo ring-2 ring-indigo/5">
                       {String.fromCharCode(64+i)}
                    </div>
                  ))}
               </div>
               <div>
                  <div className="flex items-center gap-1 text-saffron">
                     {[1, 2, 3, 4, 5].map(i => <Star key={i} className="w-4 h-4 fill-current" />)}
                  </div>
                  <p className="text-xs font-bold text-indigo-mid opacity-60">Trusted by 50,000+ students across India</p>
               </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="flex-1 relative"
          >
            <div className="relative z-10 bg-white p-4 rounded-[40px] shadow-2xl border-8 border-indigo/5">
               <img
                src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&q=80&w=800"
                alt="App Preview"
                className="rounded-[32px] w-full h-auto"
               />
               <div className="absolute inset-0 flex items-center justify-center bg-indigo/5 rounded-[32px] m-4 opacity-0 hover:opacity-100 transition-opacity cursor-pointer group" onClick={() => setShowDemo(true)}>
                  <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center shadow-2xl scale-90 group-hover:scale-100 transition-transform">
                    <Play className="w-10 h-10 text-indigo fill-current ml-1" />
                  </div>
               </div>
               {/* Floating Widgets */}
               <Card className="absolute -top-10 -right-6 p-4 border-none shadow-2xl bg-white scale-75 sm:scale-100 animate-bounce transition-all" style={{ animationDuration: '3s' }}>
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green/10 text-green rounded-xl flex items-center justify-center">
                       <CheckCircle2 className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black opacity-40 uppercase tracking-tighter">Doubt Solved</p>
                      <p className="text-sm font-extrabold text-indigo">Instantly by AI</p>
                    </div>
                  </div>
               </Card>
               <Card className="absolute -bottom-10 -left-6 p-4 border-none shadow-2xl bg-indigo text-white scale-75 sm:scale-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center text-saffron">
                       <Zap className="w-6 h-6 fill-current" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black opacity-40 uppercase tracking-tighter">Performance</p>
                      <p className="text-sm font-extrabold text-white">+40% Score Hike</p>
                    </div>
                  </div>
               </Card>
            </div>
            {/* Background blobs */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-indigo-light/30 rounded-full blur-[100px] -z-10" />
          </motion.div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="px-6 py-32 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-indigo mb-6 tracking-tight">Everything You Need to Topper</h2>
            <p className="text-xl text-indigo-mid max-w-2xl mx-auto opacity-70 font-medium leading-relaxed">We've identified and fixed the gaps left by traditional learning apps.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              { icon: Zap, title: 'Instant AI Doubt Solver', desc: 'Just scan any question and get step-by-step solutions in your native language instantly.' },
              { icon: Target, title: 'Adaptive Learning Path', desc: 'Our AI analyzes your test results to find weak spots and adjusts your study plan daily.' },
              { icon: Users, title: 'Peer Study Groups', desc: 'Join moderated groups of students studying for the same board exams. Real-time collaboration.' },
              { icon: ShieldCheck, title: 'Parent Command Center', desc: 'Real-time progress tracking, weekly WhatsApp reports, and goal setting for parents.' },
              { icon: Globe, title: 'Multilingual Support', desc: 'Learn in your mother tongue. We support 22+ Indian languages including Hindi, Tamil, and Marathi.' },
              { icon: Award, title: 'PYQ & Mock Tests', desc: '10 years of previous papers with AI feedback on every attempt to simulate the real exam.' },
            ].map((feature, i) => (
              <Card key={i} className="p-8 hover:border-indigo transition-all group hover:-translate-y-2 duration-300">
                <div className="w-16 h-16 bg-indigo-light/50 text-indigo rounded-2xl flex items-center justify-center mb-8 group-hover:bg-indigo group-hover:text-white transition-all">
                  <feature.icon className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-extrabold text-indigo mb-4 tracking-tight">{feature.title}</h3>
                <p className="text-indigo-mid opacity-70 leading-relaxed font-medium">{feature.desc}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="px-6 py-32 bg-indigo-light/10">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-indigo mb-6 tracking-tight">Simple, Transparent Pricing</h2>
            <p className="text-xl text-indigo-mid max-w-2xl mx-auto opacity-70 font-medium">Quality education should be accessible to every student in India.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              { name: 'Free', price: '₹0', features: ['10 AI Doubts / day', '2 Subjects', 'Basic Chapter Tests', 'Public Study Groups'], button: 'Get Started' },
              { name: 'Student Pro', price: '₹99', features: ['Unlimited AI Doubts', 'All Subjects', 'Full Mock Exams', 'Offline Access', 'Priority Support'], button: 'Start Pro Free Trial', highlight: true },
              { name: 'Annual Pro', price: '₹799', priceLabel: '/year', features: ['All Pro Features', 'Save 33%', '1-on-1 AI Counseling', 'Career Guidance'], button: 'Go Annual Pro' },
            ].map((plan, i) => (
              <Card key={i} className={`p-8 flex flex-col ${plan.highlight ? 'bg-indigo text-white scale-105 shadow-2xl ring-4 ring-indigo/5 z-10' : 'bg-white text-indigo border-indigo-light'}`}>
                <h3 className="text-xl font-bold mb-2 uppercase tracking-widest opacity-60">{plan.name}</h3>
                <div className="flex items-end gap-1 mb-8">
                  <span className="text-5xl font-black">{plan.price}</span>
                  <span className="text-sm font-bold opacity-60 mb-1">{plan.priceLabel || '/month'}</span>
                </div>
                <ul className="space-y-4 mb-10 flex-1">
                  {plan.features.map((f, j) => (
                    <li key={j} className="flex items-center gap-3 text-sm font-bold">
                      <CheckCircle2 className={`w-5 h-5 shrink-0 ${plan.highlight ? 'text-saffron' : 'text-green'}`} />
                      <span className={plan.highlight ? 'opacity-90' : 'opacity-70'}>{f}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  onClick={() => navigate('/signup')}
                  variant={plan.highlight ? 'secondary' : 'primary'}
                  className={`w-full py-4 text-lg rounded-xl shadow-lg ${plan.highlight ? 'shadow-saffron/20' : ''}`}
                >
                  {plan.button}
                </Button>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="px-6 py-32 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-20">
            <h2 className="text-4xl sm:text-5xl font-extrabold text-indigo mb-6 tracking-tight">Hear from Our Toppers</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {[
              { name: 'Arjun Verma', class: 'Class 10 CBSE', quote: "The AI doubt solver is a lifesaver. I don't have to wait for school to get my math questions cleared anymore!" },
              { name: 'Sanya Iyer', class: 'Class 12 Maharashtra Board', quote: "The adaptive mock tests helped me identify my weak spots in Physics. My scores improved by 25% in just a month." },
            ].map((t, i) => (
              <Card key={i} className="p-8 border-indigo-light/50 bg-indigo-light/5">
                <div className="flex gap-1 text-saffron mb-6">
                  {[1, 2, 3, 4, 5].map(star => <Star key={star} className="w-5 h-5 fill-current" />)}
                </div>
                <p className="text-xl font-medium text-indigo-mid mb-8 italic">"{t.quote}"</p>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-indigo text-white flex items-center justify-center font-bold">{t.name[0]}</div>
                  <div>
                    <p className="font-bold text-indigo">{t.name}</p>
                    <p className="text-xs font-bold text-indigo-mid opacity-50 uppercase tracking-widest">{t.class}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section (Added for navigation target) */}
      <section id="faq" className="px-6 py-32 bg-indigo-light/5">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-extrabold text-indigo mb-4 tracking-tight">Frequently Asked Questions</h2>
            <p className="text-indigo-mid opacity-70 font-medium">Everything you need to know about VidyaPath.</p>
          </div>
          <div className="space-y-4">
            {[
              { q: "Is VidyaPath available for all state boards?", a: "Yes, we support CBSE, ICSE, and all major state boards in India including Maharashtra, UP, Karnataka, and more." },
              { q: "Can I use the AI Doubt Solver for free?", a: "Free users get 10 AI doubts per day. For unlimited access, you can upgrade to Student Pro." },
              { q: "Do you provide NCERT solutions?", a: "Yes, we have complete step-by-step solutions for all NCERT textbooks from Class 5 to 12." }
            ].map((faq, i) => (
              <Card key={i} className="p-6">
                <h4 className="font-bold text-indigo mb-2 text-lg">{faq.q}</h4>
                <p className="text-indigo-mid opacity-70 leading-relaxed">{faq.a}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24">
         <div className="max-w-7xl mx-auto">
            <Card className="bg-indigo p-12 sm:p-24 text-white border-none text-center relative overflow-hidden shadow-3xl">
               <div className="relative z-10 max-w-3xl mx-auto">
                  <h2 className="text-4xl sm:text-6xl font-extrabold mb-8 leading-tight tracking-tighter">Ready to transform your study routine?</h2>
                  <p className="text-xl text-indigo-light mb-12 opacity-80 font-medium leading-relaxed">
                    Join thousands of students who are already using VidyaPath to excel in their academics.
                  </p>
                  <div className="flex flex-col sm:flex-row gap-6 justify-center">
                     <Button
                      onClick={() => navigate('/signup')}
                      variant="secondary"
                      className="px-12 py-6 text-2xl rounded-2xl w-full sm:w-auto shadow-2xl shadow-saffron/30 active:scale-95"
                     >
                       Sign Up Free Now
                     </Button>
                     <Button
                      onClick={() => window.location.href = 'mailto:sales@vidyapath.edu'}
                      className="bg-white/10 hover:bg-white/20 border-white/20 px-12 py-6 text-2xl rounded-2xl w-full sm:w-auto backdrop-blur-xl"
                     >
                       Contact School Sales
                     </Button>
                  </div>
               </div>
               {/* Background effects */}
               <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-saffron/20 rounded-full blur-[120px] -mr-64 -mt-64" />
               <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-[120px] -ml-64 -mb-64" />
            </Card>
         </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-20 border-t border-indigo-light bg-white">
         <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-16">
            <div className="max-w-xs">
               <div className="flex items-center gap-2 mb-6">
                  <div className="w-10 h-10 bg-indigo rounded-xl flex items-center justify-center">
                    <span className="text-white font-black text-xl">V</span>
                  </div>
                  <h2 className="text-2xl font-extrabold text-indigo tracking-tight">VidyaPath</h2>
               </div>
               <p className="text-sm font-medium text-indigo-mid opacity-60 leading-relaxed mb-8">
                 India's leading AI-powered educational platform, providing high-quality, personalized learning for every student.
               </p>
               <div className="flex gap-4">
                  <button className="w-10 h-10 rounded-xl bg-indigo-light/30 flex items-center justify-center text-indigo hover:bg-indigo hover:text-white transition-all"><Twitter className="w-5 h-5" /></button>
                  <button className="w-10 h-10 rounded-xl bg-indigo-light/30 flex items-center justify-center text-indigo hover:bg-indigo hover:text-white transition-all"><Instagram className="w-5 h-5" /></button>
                  <button className="w-10 h-10 rounded-xl bg-indigo-light/30 flex items-center justify-center text-indigo hover:bg-indigo hover:text-white transition-all"><Linkedin className="w-5 h-5" /></button>
                  <button className="w-10 h-10 rounded-xl bg-indigo-light/30 flex items-center justify-center text-indigo hover:bg-indigo hover:text-white transition-all"><Youtube className="w-5 h-5" /></button>
               </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-16">
               <div className="space-y-6">
                  <h4 className="font-black text-indigo/40 text-xs uppercase tracking-[0.2em] mb-8">Product</h4>
                  <ul className="space-y-4">
                     <li><button onClick={() => navigate('/onboarding')} className="text-indigo font-bold hover:text-saffron transition-all text-left">Study Plan</button></li>
                     <li><button onClick={() => navigate('/doubt-solver')} className="text-indigo font-bold hover:text-saffron transition-all text-left">Doubt AI</button></li>
                     <li><button onClick={() => navigate('/tests')} className="text-indigo font-bold hover:text-saffron transition-all text-left">Mock Tests</button></li>
                     <li><button onClick={() => scrollToSection('pricing')} className="text-indigo font-bold hover:text-saffron transition-all text-left">Pricing</button></li>
                  </ul>
               </div>
               <div className="space-y-6">
                  <h4 className="font-black text-indigo/40 text-xs uppercase tracking-[0.2em] mb-8">Company</h4>
                  <ul className="space-y-4">
                     <li><button onClick={() => scrollToSection('faq')} className="text-indigo font-bold hover:text-saffron transition-all text-left">About Us</button></li>
                     <li><button onClick={() => window.open('https://linkedin.com', '_blank')} className="text-indigo font-bold hover:text-saffron transition-all text-left">Careers</button></li>
                     <li><button onClick={() => scrollToSection('faq')} className="text-indigo font-bold hover:text-saffron transition-all text-left">Terms</button></li>
                     <li><button onClick={() => scrollToSection('faq')} className="text-indigo font-bold hover:text-saffron transition-all text-left">Privacy</button></li>
                  </ul>
               </div>
               <div className="space-y-6 col-span-2 sm:col-span-1">
                  <h4 className="font-black text-indigo/40 text-xs uppercase tracking-[0.2em] mb-8">Support</h4>
                  <ul className="space-y-4">
                     <li><button onClick={() => scrollToSection('faq')} className="text-indigo font-bold hover:text-saffron transition-all text-left">Help Center</button></li>
                     <li><button onClick={() => window.location.href = 'mailto:support@vidyapath.edu'} className="text-indigo font-bold hover:text-saffron transition-all text-left">Contact Us</button></li>
                     <li><button onClick={() => window.location.href = 'mailto:feedback@vidyapath.edu'} className="text-indigo font-bold hover:text-saffron transition-all text-left">Feedback</button></li>
                  </ul>
               </div>
            </div>
         </div>
         <div className="max-w-7xl mx-auto pt-12 mt-20 border-t border-indigo-light flex flex-col sm:flex-row justify-between items-center gap-4 text-[10px] font-black text-indigo/30 uppercase tracking-widest">
            <p>© 2024 VidyaPath Education Pvt Ltd.</p>
            <p className="flex items-center gap-1">Made with <Star className="w-3 h-3 fill-current text-saffron" /> for Indian Students</p>
         </div>
      </footer>

      {/* Demo Modal */}
      <AnimatePresence>
        {showDemo && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowDemo(false)}
              className="absolute inset-0 bg-indigo/90 backdrop-blur-sm"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="relative w-full max-w-4xl aspect-video bg-black rounded-3xl overflow-hidden shadow-3xl"
            >
              <button
                onClick={() => setShowDemo(false)}
                className="absolute top-4 right-4 z-10 p-3 bg-white/10 hover:bg-white/20 text-white rounded-full backdrop-blur-md transition-all"
              >
                <X className="w-6 h-6" />
              </button>
              <div className="w-full h-full flex flex-col items-center justify-center text-white p-12 text-center">
                 <Play className="w-20 h-20 fill-current mb-6 opacity-20" />
                 <h3 className="text-3xl font-black mb-4">VidyaPath Demo</h3>
                 <p className="text-xl opacity-60 max-w-md">Our product tour video is being prepared. In the meantime, you can explore the app by signing up!</p>
                 <Button variant="secondary" className="mt-8 px-8 py-4" onClick={() => navigate('/signup')}>Get Started Now</Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
