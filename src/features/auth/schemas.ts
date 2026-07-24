import { z } from 'zod'

export const signUpSchema = z.object({
  fullName: z.string().trim().min(2, 'Escribe un nombre de al menos 2 caracteres'),
  email: z.email('Escribe un correo válido'),
  password: z.string().min(8, 'Usa al menos 8 caracteres'),
})

export const signInSchema = z.object({
  email: z.email('Escribe un correo válido'),
  password: z.string().min(1, 'Escribe tu contraseña'),
})

export type SignUpFormValues = z.infer<typeof signUpSchema>
export type SignInFormValues = z.infer<typeof signInSchema>
