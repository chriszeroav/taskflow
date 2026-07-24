import { Input, Label } from '@/shared/components/ui'
import { cn } from '@/shared/lib/utils'
import type { ComponentPropsWithRef } from 'react'
import type {
  ControllerFieldState,
  ControllerRenderProps,
  FieldPath,
  FieldValues,
} from 'react-hook-form'

type FormInputProps<TFieldValues extends FieldValues, TName extends FieldPath<TFieldValues>> = Omit<
  ComponentPropsWithRef<'input'>,
  'className' | 'defaultValue' | 'name' | 'onBlur' | 'onChange' | 'ref' | 'value'
> & {
  field: ControllerRenderProps<TFieldValues, TName>
  fieldState: ControllerFieldState
  label: string
  hint?: string
}

export const FormInput = <TFieldValues extends FieldValues, TName extends FieldPath<TFieldValues>>({
  field,
  fieldState,
  label,
  hint,
  id = field.name,
  ...inputProps
}: FormInputProps<TFieldValues, TName>) => {
  const error = fieldState.error?.message
  const descriptionId = error ? `${id}-error` : hint ? `${id}-hint` : undefined

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-4">
        <Label htmlFor={id}>{label}</Label>
        {hint && !error && (
          <span id={`${id}-hint`} className="text-xs text-zinc-400">
            {hint}
          </span>
        )}
      </div>
      <Input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={descriptionId}
        className={cn(error && 'text-red-950')}
        {...inputProps}
        {...field}
      />
      {error && (
        <p id={`${id}-error`} className="text-xs text-red-600">
          {error}
        </p>
      )}
    </div>
  )
}
