import React, { createContext, useContext, useEffect, useState } from 'react'
import { supabase } from '../lib/supabaseClient'
import { useAuthStore } from '../store/authStore'
import { Loader2 } from 'lucide-react'

const AuthContext = createContext({})

export const AuthProvider = ({ children }) => {
  const { user, setUser, profile, setProfile, session, setSession } = useAuthStore()
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Safety timeout to prevent infinite loading screen
    const timer = setTimeout(() => {
      if (loading) {
        console.warn("Auth initialization timed out. Proceeding to app...")
        setLoading(false)
      }
    }, 5000)

    const initSession = async () => {
      try {
        console.log("Initializing session...")
        const { data: { session: initialSession }, error } = await supabase.auth.getSession()

        if (error) throw error

        if (initialSession) {
          console.log("Session found:", initialSession.user.email)
          setSession(initialSession)
          setUser(initialSession.user)

          try {
            const { data: profileData } = await supabase
              .from('profiles')
              .select('*')
              .eq('id', initialSession.user.id)
              .single()

            setProfile(profileData || { full_name: 'Student', onboarding_completed: false })
          } catch (pErr) {
            console.warn("Profile fetch error:", pErr)
            setProfile({ full_name: 'Student', onboarding_completed: false })
          }
        } else {
          console.log("No initial session found.")
        }
      } catch (err) {
        console.warn("Auth initialization error:", err.message)
      } finally {
        setLoading(false)
        clearTimeout(timer)
      }
    }

    initSession()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (event, currentSession) => {
      console.log("Auth Event:", event)

      if (currentSession) {
        setSession(currentSession)
        setUser(currentSession.user)

        // Only fetch profile if it's not already in store or if event is SIGNED_IN
        if (!profile || event === 'SIGNED_IN') {
          const { data } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', currentSession.user.id)
            .single()
          setProfile(data || { full_name: 'Student', onboarding_completed: false })
        }
      } else {
        setUser(null)
        setSession(null)
        setProfile(null)
      }

      setLoading(false)
    })

    return () => {
      subscription.unsubscribe()
      clearTimeout(timer)
    }
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-cream p-6 text-center">
        <div className="w-20 h-20 bg-indigo rounded-3xl flex items-center justify-center shadow-2xl mb-8 animate-pulse">
          <Loader2 className="w-10 h-10 text-white animate-spin" />
        </div>
        <h2 className="text-2xl font-black text-indigo tracking-tight mb-2">VidyaPath</h2>
        <p className="text-indigo-mid opacity-50 text-xs font-bold uppercase tracking-widest">Initializing AI Tutor...</p>

        {/* Fallback button if stuck */}
        <button
          onClick={() => setLoading(false)}
          className="mt-12 text-[10px] font-black text-indigo/20 uppercase tracking-widest hover:text-indigo transition-all"
        >
          Taking too long? Click here to skip
        </button>
      </div>
    )
  }

  return (
    <AuthContext.Provider value={{ user, profile, session, loading }}>
      {children}
    </AuthContext.Provider>
  )
}

export const useAuth = () => useContext(AuthContext)
