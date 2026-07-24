import { supabase } from '../lib/supabase'
import type { User } from '@supabase/supabase-js'

export const signOut = async () => {
  const { error } = await supabase.auth.signOut()
  if (error) throw error
}

export const getSession = async () => {
  const { data, error } = await supabase.auth.getSession()
  if (error) throw error
  return data.session?.user ?? null
}

export const subscribeToAuthChanges = (onChange: (user: User | null) => void) => {
  const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
    onChange(session?.user ?? null)
  })
  return listener
}
