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
import { useEffect } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import sendCode from '@/services/auth/send-code'

const FormSchema = z.object({
    pin: z.string().min(6, {
        message: 'Preencha com o código de 6 digitos',
    }),
})

const EmailCodeForm2 = () => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const email = searchParams.get('email')
    const password = searchParams.get('password')

    useEffect(() => {
        if (!email || !password) {
            router.push('/autenticacao/cadastrar_se')
        }
    }, [email, password])

    const form = useForm<z.infer<typeof FormSchema>>({
        resolver: zodResolver(FormSchema),
        defaultValues: {
            pin: '',
        },
    })

    const onSubmit = async () => {
        // TODO: fix this bullshit, this should check with the server on the code atribute
        const answer = await sendNewAccountCode()
        if (answer && email) {
            const code = form.getValues().pin
            const response = await sendCode(email, code)
            if (response) {
                toast({
                    title: 'Sucesso',
                    description: 'Código verificado',
                })
                setTimeout(() => {
                    // send new password to server
                    router.push(
                        `/autenticacao/cadastrar_se/pagamento?email=${email}&password=${password}`
                    )
                }, 3000)
            } else {
                toast({
                    variant: 'destructive',
                    description: 'Código inválido, tente novamente',
                })
            }
        } else {
            toast({
                variant: 'destructive',
                description:
                    'Código não pode ser enviado ao servidor, tente novamente',
            })
        }
    }

    const onResend = async (email?: string | null) => {
        const answer = await sendNewAccountCode()
        if (answer) {
            toast({
                title: 'Sucesso',
                description: 'Código reenviado',
            })
        } else {
            toast({
                variant: 'destructive',
                description: 'Erro ao reenviar código, tente novamente',
            })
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
                                <p className="text-center">{email}</p>
                            </FormDescription>
                            <FormMessage className="flex justify-center" />
                        </FormItem>
                    )}
                />
                <div className="flex items-center justify-center space-x-7 lg:space-x-12">
                    <Button
                        type="button"
                        className="w-1/3 text-wrap py-6 text-xs md:w-1/2 md:py-0 md:text-sm"
                        onClick={() => onResend(email)}
                    >
                        Mandar código novamente
                    </Button>
                    <Button
                        type="submit"
                        className="w-1/3 py-6 text-xs md:w-1/2 md:py-0 md:text-sm"
                    >
                        Próximo
                    </Button>
                </div>
                <div className="flex w-full items-center justify-center">
                    <Button
                        type="button"
                        variant="outline"
                        className="w-1/3 py-6 text-xs md:text-sm"
                        onClick={() => router.push('/autenticacao/entrar')}
                    >
                        Cancelar
                    </Button>
                </div>
            </form>
        </Form>
    )
}

export default EmailCodeForm2
