import { useState } from 'react'
import { useAuth } from '@/shared/contexts/auth'
import { signOut } from '@/shared/services/auth'

export const DashboardPage = () => {
  const { user } = useAuth()
  const [error, setError] = useState<string | null>(null)

  const handleSignOut = async () => {
    setError(null)

    try {
      await signOut()
    } catch (signOutError) {
      setError(signOutError instanceof Error ? signOutError.message : 'No se pudo cerrar la sesión')
    }
  }

  return (
    <div>
      <p>Sesión iniciada como: {user?.email}</p>
      <button type="button" onClick={handleSignOut}>
        Cerrar sesión
      </button>
      {error && <p>{error}</p>}
    </div>
  )
}
