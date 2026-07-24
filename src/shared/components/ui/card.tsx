import { cn } from '@/shared/lib/utils'
import type { ComponentPropsWithRef, ReactNode } from 'react'

interface CardProps extends Omit<ComponentPropsWithRef<'div'>, 'title'> {
  title?: ReactNode
  description?: ReactNode
}

export const Card = ({ title, description, className, children, ...props }: CardProps) => {
  return (
    <div
      className={cn('rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-7', className)}
      {...props}
    >
      {(title || description) && (
        <div className="mb-7 text-center">
          {title && (
            <h1 className="text-3xl font-semibold tracking-[-0.035em] text-zinc-950 sm:text-[2rem]">
              {title}
            </h1>
          )}
          {description && (
            <p className="mx-auto mt-2 max-w-sm text-sm leading-6 text-zinc-500">{description}</p>
          )}
        </div>
      )}

      {children}
    </div>
  )
}
