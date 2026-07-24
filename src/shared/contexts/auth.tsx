import { createContext, useContext } from 'react'
import { useAuthSession } from '../hooks/use-auth-session'
import type { AuthState } from '../types/auth'
import type { ReactNode } from 'react'

const AuthContext = createContext<AuthState | undefined>(undefined)

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, loading, error] = useAuthSession()
  return <AuthContext.Provider value={{ user, loading, error }}>{children}</AuthContext.Provider>
}

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth debe usarse dentro de un AuthProvider')
  }
  return context
}
