import { create } from 'zustand'
import { persist, createJSONStorage } from 'zustand/middleware'

export const useAuthStore = create(
  persist(
    (set) => ({
      user: null,
      profile: null,
      session: null,
      isDemoMode: false,
      setUser: (user) => set({ user }),
      setProfile: (profile) => set({ profile }),
      setSession: (session) => set({ session }),
      setDemoMode: (isDemoMode) => set({ isDemoMode }),
      signOut: () => {
        set({ user: null, profile: null, session: null, isDemoMode: false });
        localStorage.removeItem('vidyapath-auth-storage');
      },
    }),
    {
      name: 'vidyapath-auth-storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
)
