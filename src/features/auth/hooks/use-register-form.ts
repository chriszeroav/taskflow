import { zodResolver } from '@hookform/resolvers/zod'
import {
  useForm,
  type Control,
  type SubmitHandler,
  type UseFormHandleSubmit,
} from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { toast } from 'sonner'
import { getAuthErrorMessage } from '../auth-error'
import { signUpSchema, type SignUpFormValues } from '../schemas'
import { signUp } from '../services'

interface UseRegisterFormResult {
  control: Control<SignUpFormValues>
  onSubmit: ReturnType<UseFormHandleSubmit<SignUpFormValues>>
  isSubmitting: boolean
}

export const useRegisterForm = (): UseRegisterFormResult => {
  const navigate = useNavigate()
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<SignUpFormValues>({
    resolver: zodResolver(signUpSchema),
    defaultValues: { fullName: '', email: '', password: '' },
  })

  const submit: SubmitHandler<SignUpFormValues> = async (values) => {
    try {
      const { session } = await signUp(values)

      if (session) {
        navigate('/dashboard')
        return
      }

      toast.success('Cuenta creada. Revisa tu correo para activarla.')
    } catch (error) {
      toast.error(getAuthErrorMessage(error, 'No pudimos crear tu cuenta. Inténtalo de nuevo.'))
    }
  }

  return {
    control,
    onSubmit: handleSubmit(submit),
    isSubmitting,
  }
}
