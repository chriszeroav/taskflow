import { cn } from '@/shared/lib/utils'
import type { ComponentPropsWithRef } from 'react'

export const Input = ({ className, ...props }: ComponentPropsWithRef<'input'>) => {
  return (
    <input
      className={cn(
        'flex h-11 w-full rounded-xl border border-zinc-200 bg-white px-3.5 text-sm text-zinc-950 shadow-sm outline-none transition placeholder:text-zinc-400 hover:border-zinc-300 focus:border-zinc-400 focus:ring-2 focus:ring-zinc-200 disabled:cursor-not-allowed disabled:bg-zinc-50 disabled:opacity-60 aria-invalid:border-red-400 aria-invalid:focus:ring-red-100',
        className
      )}
      {...props}
    />
  )
}
