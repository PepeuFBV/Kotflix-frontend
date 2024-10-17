'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Button } from '@/components/ui/button'
import {
    Form,
    FormField,
    FormItem,
    FormControl,
    FormMessage,
    FormDescription,
} from '@/components/ui/form'
import { toast } from '@/components/ui/use-toast'
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSeparator,
    InputOTPSlot,
} from '@/components/ui/input-otp'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { setSessionStorage } from '@/services/session-storage/session-data'
import { Spinner } from '@/components/ui/spinner'
import axiosInstance, { setAuthToken } from '@/services/axios/axios-instance'

const FormSchema = z.object({
    pin: z.string().min(6, {
        message: 'Preencha com o código de 6 digitos',
    }),
})

// esqueci-senha/codigo page
const InputOTPForm = () => {
    const router = useRouter()

    const [email, setEmail] = useState<string>('')
    const [loading, setLoading] = useState<boolean>(false)

    useEffect(() => {
        // get the recovery email from the session storage and set it to the email state
        const fetchSession = async () => {
            const storedEmail = sessionStorage.getItem('recovery-email')
            if (storedEmail) {
                setEmail(storedEmail)
                sessionStorage.removeItem('recovery-email')
            }
        }
        fetchSession()
    }, [])

    const form = useForm<z.infer<typeof FormSchema>>({
        resolver: zodResolver(FormSchema),
        defaultValues: {
            pin: '',
        },
    })

    const onSubmit = async () => {
        const code = form.getValues().pin
        if (!email) {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Ocorreu um erro, tente novamente',
            })
            setTimeout(() => {
                router.push('/esqueci_senha')
            }, 250)
        } else {
            axiosInstance
                .post('auth/password_recovery_code', { email, code })
                .then((response) => {
                    if (response.status === 200) {
                        toast({
                            title: 'Sucesso',
                            description: 'Código validado com sucesso',
                        })
                    }
                    setSessionStorage('token', email)
                    setAuthToken(response.data.token)
                    setTimeout(() => {
                        router.push('/esqueci_senha/nova_senha')
                    }, 250)
                })
                .catch((error) => {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description:
                            'Erro ao validar o código, tente novamente',
                    })
                })
        }
    }

    async function onResend(email: string) {
        if (!email) {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Erro ao enviar o código, tente novamente',
            })
            setTimeout(() => {
                router.push('/esqueci_senha')
            }, 250)
        } else {
            setLoading(true)
            axiosInstance
                .post('user/auth/send_recovery_code', { email })
                .then((response) => {
                    if (response.status === 200) {
                        toast({
                            description:
                                'O código foi enviado para o seu email',
                        })
                    }
                    setLoading(false)
                })
                .catch((error) => {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Erro na conexão com o servidor',
                    })
                    setLoading(false)
                })
        }
        setLoading(false)
    }

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex flex-col space-y-6"
            >
                <FormField
                    control={form.control}
                    name="pin"
                    render={({ field }) => (
                        <FormItem>
                            <FormControl>
                                <InputOTP maxLength={6} {...field}>
                                    <InputOTPGroup className="w-full justify-center">
                                        <InputOTPSlot index={0} />
                                        <InputOTPSlot index={1} />
                                        <InputOTPSlot index={2} />
                                        <InputOTPSeparator />
                                        <InputOTPSlot
                                            index={3}
                                            className="border-l"
                                        />
                                        <InputOTPSlot index={4} />
                                        <InputOTPSlot index={5} />
                                    </InputOTPGroup>
                                </InputOTP>
                            </FormControl>
                            <FormDescription className="text-xs">
                                <p>
                                    Coloque aqui o código de 6 digitos enviado
                                    ao seu email
                                </p>
                                <p className="text-center underline">{email}</p>
                            </FormDescription>
                            <FormMessage className="flex justify-center" />
                        </FormItem>
                    )}
                />
                <div className="flex items-center justify-center space-x-7 lg:space-x-12">
                    <motion.div
                        className="w-1/3 py-6 md:w-1/2 md:py-0"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 1 }}
                    >
                        <Button
                            type="button"
                            className={`flex w-full items-center space-x-2 text-wrap text-xs md:text-sm ${loading ? 'cursor-not-allowed' : ''}`}
                            onClick={() => !loading && onResend(email)}
                            disabled={loading}
                        >
                            <Spinner
                                hidden={!loading}
                                className="flex-shrink-0"
                            />
                            <p>Reenviar código</p>
                        </Button>
                    </motion.div>
                    <motion.div
                        className="w-1/3 py-6 md:w-1/2 md:py-0"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 1 }}
                    >
                        <Button
                            type="submit"
                            className="w-full text-xs md:text-sm"
                        >
                            Próximo
                        </Button>
                    </motion.div>
                </div>
                <div className="flex w-full items-center justify-center">
                    <Button
                        type="button"
                        variant="outline"
                        className="w-1/3 py-5 text-xs md:text-sm"
                        onClick={() => router.push('/esqueci_senha')}
                    >
                        Cancelar
                    </Button>
                </div>
            </form>
        </Form>
    )
}

export default InputOTPForm
