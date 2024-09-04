'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { set, useForm } from 'react-hook-form'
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
import sendNewAccountCode from '@/services/auth/send-new-account-code'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import sendCode from '@/services/auth/send-code'
import { motion } from 'framer-motion'
import { setSessionStorage } from '@/services/session-storage/session-data'

const FormSchema = z.object({
    pin: z.string().min(6, {
        message: 'Preencha com o código de 6 digitos',
    }),
})

const EmailCodeForm2 = () => {
    const router = useRouter()

    const [firstSend, setFirstSend] = useState<boolean>(false)
    const [token, setToken] = useState<string>('')
    const [email, setEmail] = useState<string>('')

    useEffect(() => {
        // checks if user already confirmed email
        const confirmedCode = sessionStorage.getItem('signup-confirmedCode')
        if (confirmedCode) {
            sessionStorage.clear()
            setSessionStorage('signup-token', token)
            router.push('/cadastrar_se/pagamento')
        } else {
            setToken(sessionStorage.getItem('signup-token') || '')
            setEmail(sessionStorage.getItem('signup') || '')
            if (!firstSend) {
                firstSendCall()
            }
        }
    }, [])

    async function firstSendCall() {
        if (token) {
            try {
                const response = await sendNewAccountCode(token)
                if (response.status === 200) {
                    toast({
                        title: 'Sucesso',
                        description: 'Código enviado ao email',
                    })
                } else {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Erro ao enviar código, tente novamente',
                    })
                }
            } catch (error) {
                toast({
                    variant: 'destructive',
                    title: 'Erro',
                    description: 'Erro na conexão com o servidor',
                })
            }
            setFirstSend(true)
        }
    }

    const form = useForm<z.infer<typeof FormSchema>>({
        resolver: zodResolver(FormSchema),
        defaultValues: {
            pin: '',
        },
    })

    const onSubmit = async () => {
        if (token) {
            // sends a new code to the email
            const code = form.getValues().pin
            const response = await sendCode(token, code)
            if (response.status === 200) {
                toast({
                    title: 'Sucesso',
                    description: 'Código verificado',
                })
                setTimeout(() => {
                    sessionStorage.clear() // clears the sessionStorage
                    // the sessionStorage already contains the email, password and token, so we just need to redirect to the next page with a new item in the sessionStorage, confirmedCode as true
                    setSessionStorage('signup-token', token)
                    setSessionStorage('signup-confirmedCode', 'true')
                    router.push(`/cadastrar_se/pagamento`)
                }, 1000)
            } else {
                toast({
                    variant: 'destructive',
                    title: 'Erro',
                    description: 'Código inválido, tente novamente',
                })
            }
        } else {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Erro na conexão com o servidor',
            })
            setTimeout(() => {
                router.push('/cadastrar_se')
            }, 1000)
        }
    }

    const onResend = async () => {
        if (email && token) {
            try {
                const answer = await sendNewAccountCode(token) // sends a new code to the email
                if (answer.status === 200) {
                    toast({
                        title: 'Sucesso',
                        description: 'Código reenviado',
                    })
                } else {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Erro ao reenviar código, tente novamente',
                    })
                }
            } catch (error) {
                toast({
                    variant: 'destructive',
                    title: 'Erro',
                    description: 'Erro na conexão com o servidor',
                })
            }
        } else {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description:
                    'Erro ao reenviar código, tente novamente mais tarde',
            })
            router.push('/cadastrar_se')
        }
    }

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="apace-y-4 flex min-w-full flex-col items-center justify-center md:space-y-6"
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
                                <p className="text-center">{email}</p>
                            </FormDescription>
                            <FormMessage className="flex justify-center" />
                        </FormItem>
                    )}
                />
                <div className="flex w-full items-center justify-center space-x-7 lg:space-x-12">
                    <motion.div
                        className="w-[30%] py-6 md:w-[15%] md:py-0"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 1 }}
                    >
                        <Button
                            type="button"
                            className="w-full text-wrap text-xs md:text-sm"
                            onClick={() => onResend()}
                        >
                            Reenviar código
                        </Button>
                    </motion.div>
                    <motion.div
                        className="w-[30%] py-6 md:w-[15%] md:py-0"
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
                        className="w-[25%] py-4 text-xs md:w-[15%] md:text-sm"
                        onClick={() => router.push('/entrar')}
                    >
                        Cancelar
                    </Button>
                </div>
            </form>
        </Form>
    )
}

export default EmailCodeForm2
