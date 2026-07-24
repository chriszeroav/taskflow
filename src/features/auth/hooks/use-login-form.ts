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
import { signInSchema, type SignInFormValues } from '../schemas'
import { signIn } from '../services'

interface UseLoginFormResult {
  control: Control<SignInFormValues>
  onSubmit: ReturnType<UseFormHandleSubmit<SignInFormValues>>
  isSubmitting: boolean
}

export const useLoginForm = (): UseLoginFormResult => {
  const navigate = useNavigate()
  const {
    control,
    handleSubmit,
    formState: { isSubmitting },
  } = useForm<SignInFormValues>({
    resolver: zodResolver(signInSchema),
    defaultValues: { email: '', password: '' },
  })

  const submit: SubmitHandler<SignInFormValues> = async (values) => {
    try {
      await signIn(values)
      navigate('/dashboard')
    } catch (error) {
      toast.error(getAuthErrorMessage(error, 'No pudimos iniciar sesión. Inténtalo de nuevo.'))
    }
  }

  return {
    control,
    onSubmit: handleSubmit(submit),
    isSubmitting,
  }
}
