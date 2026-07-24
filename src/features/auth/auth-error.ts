const errorMessages: Record<string, string> = {
  invalid_credentials: 'El correo o la contraseña no son correctos.',
  email_not_confirmed: 'Confirma tu correo antes de iniciar sesión.',
  email_exists: 'Ya existe una cuenta con este correo.',
  user_already_exists: 'Ya existe una cuenta con este correo.',
  weak_password: 'Elige una contraseña más segura.',
  signup_disabled: 'El registro no está disponible en este momento.',
  over_request_rate_limit: 'Demasiados intentos. Espera un momento y vuelve a probar.',
}

export const getAuthErrorMessage = (error: unknown, fallback: string): string => {
  if (error instanceof Error && 'code' in error && typeof error.code === 'string') {
    return errorMessages[error.code] ?? fallback
  }

  return fallback
}
