import { supabase } from '@/shared/lib/supabase'
import type { SignInFormValues, SignUpFormValues } from './schemas'

export async function signIn({ email, password }: SignInFormValues) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })
  if (error) throw error
  return data
}

export async function signUp({ email, password, fullName }: SignUpFormValues) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: { data: { full_name: fullName } },
  })
  if (error) throw error
  return data
}
