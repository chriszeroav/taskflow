import { useEffect, useState } from 'react'
import { getSession, subscribeToAuthChanges } from '../services/auth'
import type { User } from '@supabase/supabase-js'

export const useAuthSession = (): [User | null, boolean, string] => {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string>('')

  useEffect(() => {
    const getData = async () => {
      try {
        const session = await getSession()
        setUser(session)
      } catch (error) {
        if (error instanceof Error) {
          setError(error.message)
        }
      } finally {
        setLoading(false)
      }
    }
    getData()
  }, [])

  useEffect(() => {
    const listener = subscribeToAuthChanges(setUser)
    return () => listener.subscription.unsubscribe()
  }, [])

  return [user, loading, error]
}
