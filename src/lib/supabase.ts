import { createClient } from '@supabase/supabase-js'

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

export const supabaseReady = !!supabaseUrl && !!supabaseAnonKey

if (!supabaseReady) {
  console.warn('[Supabase] URL/Key belum diset. Favorites tidak akan tersimpan ke database.')
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
)