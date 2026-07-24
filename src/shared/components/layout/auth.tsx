import { Outlet } from 'react-router-dom'

export const AuthLayout = () => {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-zinc-50 px-5 py-16 text-zinc-950 sm:px-8">
      <Outlet />
    </main>
  )
}
