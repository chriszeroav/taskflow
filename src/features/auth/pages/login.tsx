import { Controller } from 'react-hook-form'
import { Link } from 'react-router-dom'
import { FormInput } from '@/shared/components/form'
import { Button, Card } from '@/shared/components/ui'
import { useLoginForm } from '../hooks/use-login-form'

export const LoginPage = () => {
  const { control, onSubmit, isSubmitting } = useLoginForm()

  return (
    <Card
      className="w-full max-w-md"
      title="Inicia sesión"
      description="Accede a tu espacio para continuar organizando tus proyectos."
    >
      <form className="space-y-5" onSubmit={onSubmit} noValidate>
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
              autoFocus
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
              placeholder="Ingresa tu contraseña"
              autoComplete="current-password"
              field={field}
              fieldState={fieldState}
            />
          )}
        />

        <Button type="submit" className="w-full" disabled={isSubmitting}>
          {isSubmitting ? 'Iniciando sesión...' : 'Iniciar sesión'}
        </Button>
      </form>

      <p className="mt-6 text-center text-sm text-zinc-500">
        ¿No tienes una cuenta?{' '}
        <Link
          to="/register"
          className="font-medium text-zinc-900 underline decoration-zinc-300 underline-offset-4 transition-colors hover:decoration-zinc-900"
        >
          Regístrate
        </Link>
      </p>
    </Card>
  )
}
