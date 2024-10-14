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
import sendNewAccountCode from '@/services/auth/send-new-account-code'
import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { setSessionStorage } from '@/services/session-storage/session-data'
import { Spinner } from '@/components/ui/spinner'
import axios from 'axios'

const FormSchema = z.object({
    pin: z.string().min(6, {
        message: 'Preencha com o código de 6 digitos',
    }),
})

// from cadastrar_se/codigo page
const EmailCodeForm2 = () => {
    const router = useRouter()

    const [email, setEmail] = useState<string>('')
    const [loading, setLoading] = useState<boolean>(false)
    const [firstSend, setFirstSend] = useState<boolean>(false) // checks if the code was sent for the first time (when the page is loaded)

    useEffect(() => {
        // checks if user already confirmed email
        const confirmedCode = sessionStorage.getItem('signup-confirmedCode')
        if (confirmedCode) {
            sessionStorage.clear()
            router.push('/cadastrar_se/pagamento')
        } else {
            setEmail(sessionStorage.getItem('signup') || '')
            if (!firstSend) {
                setFirstSend(true)
            }
        }
    }, [])

    useEffect(() => {
        if (firstSend) {
            firstSendCall()
        }
    }, [firstSend])

    const form = useForm<z.infer<typeof FormSchema>>({
        resolver: zodResolver(FormSchema),
        defaultValues: {
            pin: '',
        },
    })

    const firstSendCall = async () => {
        setLoading(true)
        if (email) {
            axios
                .post('http://localhost:8080/user/auth/send_email_code', {
                    email,
                })
                .then((response) => {
                    if (response.status === 200) {
                        toast({
                            title: 'Sucesso',
                            description: 'Código enviado',
                        })
                    } else {
                        // server error
                        toast({
                            variant: 'destructive',
                            title: 'Erro',
                            description:
                                'Erro ao enviar código, tente novamente',
                        })
                    }
                })
                .catch((error) => {
                    if (error.response.status === 404) {
                        // email not found
                        toast({
                            variant: 'destructive',
                            title: 'Erro',
                            description: 'Email não encontrado',
                        })
                        setTimeout(() => {
                            router.push('/entrar')
                        }, 200)
                    } else {
                        // server error on code send
                        toast({
                            variant: 'destructive',
                            title: 'Erro',
                            description: 'Erro na conexão com o servidor',
                        })
                    }
                })
        }
        setLoading(false)
    }

    const onSubmit = async () => {
        axios
            .post('http://localhost:8080/user/auth/confirm_code', {
                email: email,
                code: form.getValues().pin,
            })
            .then((response) => {
                if (response.status === 200) {
                    toast({
                        title: 'Sucesso',
                        description: 'Código verificado',
                    })
                    setTimeout(() => {
                        sessionStorage.clear()
                        setSessionStorage('signup-confirmedCode', 'true')
                        router.push(`/cadastrar_se/pagamento`)
                    }, 200)
                } else {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Código inválido, tente novamente',
                    })
                }
            })
            .catch((error) => {
                toast({
                    variant: 'destructive',
                    title: 'Erro',
                    description: 'Erro na conexão com o servidor',
                })
                setTimeout(() => {
                    router.push('/cadastrar_se')
                }, 200)
            })
    }

    const onResend = async () => {
        setLoading(true)
        if (email) {
            axios
                .post('http://localhost:8080/user/auth/send_email_code', {
                    email,
                })
                .then((response) => {
                    if (response.status === 200) {
                        toast({
                            title: 'Sucesso',
                            description: 'Código reenviado',
                        })
                    } else {
                        toast({
                            variant: 'destructive',
                            title: 'Erro',
                            description:
                                'Erro ao reenviar código, tente novamente',
                        })
                    }
                })
                .catch((error) => {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Erro na conexão com o servidor',
                    })
                })
        }
        setLoading(false)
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
                            className={`flex w-full items-center space-x-2 text-wrap text-xs md:text-sm ${loading ? 'cursor-not-allowed' : ''}`}
                            disabled={loading}
                            onClick={() => onResend()}
                        >
                            <Spinner
                                hidden={!loading}
                                className="flex-shrink-0"
                            />
                            <p>Reenviar código</p>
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
