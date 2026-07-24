import { Controller } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { FormInput } from '@/shared/components/form'
import { Button, Card } from '@/shared/components/ui'
import { useRegisterForm } from '../hooks/use-register-form'

export const RegisterPage = () => {
  const { control, onSubmit, isSubmitting } = useRegisterForm()

  return (
    <Card
      className="w-full max-w-md"
      title="Crea tu cuenta"
      description="Empieza a organizar tareas y proyectos en un espacio simple."
    >
      <form className="space-y-5" onSubmit={onSubmit} noValidate>
        <Controller
          name="fullName"
          control={control}
          render={({ field, fieldState }) => (
            <FormInput
              id="fullName"
              type="text"
              label="Nombre completo"
              placeholder="Tu nombre"
              autoComplete="name"
              field={field}
              fieldState={fieldState}
            />
          )}
        />

        <Controller
          name="email"
          control={control}
          render={({ field, fieldState }) => (
            <FormInput
              id="email"
              type="email"
              label="Correo electrónico"
              placeholder="nombre@ejemplo.com"
              autoComplete="email"
              field={field}
              fieldState={fieldState}
            />
          )}
        />

        <Controller
          name="password"
          control={control}
          render={({ field, fieldState }) => (
            <FormInput
              id="password"
              type="password"
              label="Contraseña"
              placeholder="Crea una contraseña"
              autoComplete="new-password"
              hint="Mínimo 8 caracteres"
              field={field}
              fieldState={fieldState}
            />
          )}
        />

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Creando cuenta...' : 'Crear cuenta'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-zinc-500">
        ¿Ya tienes una cuenta?{' '}
        <Link
          to="/login"
          className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-zinc-900"
        >
          Inicia sesión
        </Link>
      </p>
    </Card>
  )
}
