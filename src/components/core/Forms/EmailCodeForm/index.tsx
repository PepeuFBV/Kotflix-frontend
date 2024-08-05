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
import sendCodeEmail from '@/services/auth/send-code-email'
import { useRouter, useSearchParams } from 'next/navigation'
import sendEmailCode from '@/services/auth/send-email-code'
import { useEffect } from 'react'

const FormSchema = z.object({
    pin: z.string().min(6, {
        message: 'Preencha com o código de 6 digitos',
    }),
})

const InputOTPForm = () => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const email = searchParams.get('email')

    useEffect(() => {
        if (!email) {
            router.push('/autenticacao/esqueci_senha')
        }
    }, [email])

    const form = useForm<z.infer<typeof FormSchema>>({
        resolver: zodResolver(FormSchema),
        defaultValues: {
            pin: '',
        },
    })

    const onSubmit = async () => {
        const answer = await sendCodeEmail()
        if (answer) {
            const code = form.getValues().pin
            router.push(
                `/autenticacao/esqueci_senha/atualizar_senha?email=${email}&code=${code}`
            )
        } else {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Código inválido',
            })
        }
    }

    const handleResend = (email: string | null) => {
        if (!email) {
            router.push('/autenticacao/esqueci_senha')
        } else {
            if (sendEmailCode(email)) {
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
                        onClick={() => handleResend(email)}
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
