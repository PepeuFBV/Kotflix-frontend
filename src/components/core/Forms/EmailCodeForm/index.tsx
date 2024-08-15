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
import createCode from '@/services/auth/create-code'
import { useRouter } from 'next/navigation'
import sendCode from '@/services/auth/send-code'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { getCookies } from '@/services/cookies/cookies'
import { sendCookies } from '@/services/cookies/cookies'
import { Cookie } from '@/services/cookies/cookie'

const FormSchema = z.object({
    pin: z.string().min(6, {
        message: 'Preencha com o código de 6 digitos',
    }),
})

const InputOTPForm = () => {
    const router = useRouter()
    const [cookies, setCookies] = useState<string[] | null>(null)

    useEffect(() => {
        const fetchCookies = async () => {
            const cookiesArray = await getCookies()
            setCookies(cookiesArray)
        }
        fetchCookies()
    }, [])

    const email = cookies
        ?.find((cookie) => cookie.includes('email'))
        ?.split('=')[1]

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
                router.push('/autenticacao/esqueci_senha')
            }, 1500)
        } else {
            const answer = await sendCode(email, code)
            if (answer) {
                const code = form.getValues().pin
                toast({
                    description: 'Código correto',
                })
                setTimeout(() => {
                    const cookies: Cookie[] = [
                        { name: 'email', value: email },
                        { name: 'code', value: code },
                    ]
                    sendCookies(
                        cookies,
                        'autenticacao/esqueci_senha/atualizar_senha'
                    )
                    router.push(`/autenticacao/esqueci_senha/atualizar_senha`)
                }, 1500)
            } else {
                toast({
                    variant: 'destructive',
                    title: 'Erro',
                    description: 'Código inválido',
                })
            }
        }
    }

    const onResend = (email?: string | null) => {
        if (!email) {
            toast({
                variant: 'destructive',
                description: 'Erro ao enviar o código, tente novamente',
            })
            setTimeout(() => {
                // send new password to server
                router.push('/autenticacao/esqueci_senha')
            }, 3000)
        } else {
            if (createCode(email)) {
                toast({
                    description: 'O código foi enviado para o seu email',
                })
            } else {
                toast({
                    variant: 'destructive',
                    description: 'Erro ao enviar o código, tente novamente',
                })
            }
        }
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
                            className="w-full text-wrap text-xs md:text-sm"
                            onClick={() => onResend(email)}
                        >
                            Mandar código novamente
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
                        onClick={() =>
                            router.push('/autenticacao/esqueci_senha')
                        }
                    >
                        Cancelar
                    </Button>
                </div>
            </form>
        </Form>
    )
}

export default InputOTPForm
