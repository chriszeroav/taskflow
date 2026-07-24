import { cn } from '@/shared/lib/utils'
import type { ComponentPropsWithRef } from 'react'

export const Label = ({ className, ...props }: ComponentPropsWithRef<'label'>) => {
  return (
    <label className={cn('text-sm font-medium leading-none text-zinc-800', className)} {...props} />
  )
}
