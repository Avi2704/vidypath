import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// This is the production-ready initialization.
// Ensure your .env.local has the correct eyJ... key from Supabase Dashboard.
export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export const checkSupabaseConfig = () => {
  return supabaseAnonKey && supabaseAnonKey.startsWith('eyJ')
}
