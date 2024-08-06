'use client'

import { useRouter, useSearchParams } from 'next/navigation'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import {
    Form,
    FormField,
    FormItem,
    FormControl,
    FormMessage,
    FormDescription,
} from '@/components/ui/form'
import { toast } from '@/components/ui/use-toast'
import { zodResolver } from '@hookform/resolvers/zod'
import { useEffect } from 'react'
import changePassword from '@/services/auth/change-password'

const schema = z
    .object({
        password1: z
            .string()
            .min(8, { message: 'Senha deve ter no mínimo 8 caracteres' })
            .regex(/[!@#$%^&*\\(),.?":{}|<>]/, {
                message: 'Senha deve ter no mínimo 1 caractere especial',
            })
            .regex(/\d/, { message: 'Senha deve ter no mínimo 1 número' }),
        password2: z.string(),
    })
    .superRefine(({ password2, password1 }, ctx) => {
        if (password2 !== password1) {
            ctx.addIssue({
                code: 'custom',
                message: 'As senhas devem ser iguais',
                path: ['password2'],
            })
        }
    })

const ResetPassword2 = () => {
    const router = useRouter()
    const searchParams = useSearchParams()
    const email = searchParams.get('email')
    const code = searchParams.get('code')

    useEffect(() => {
        if (!email || !code) {
            router.push('/autenticacao/esqueci_senha')
        }
    }, [email])

    const form = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            password1: '',
            password2: '',
        },
    })

    const onSubmit = async (values: z.infer<typeof schema>) => {
        if (!email || !code) {
            toast({
                title: 'Erro',
                description: 'Ocorreu um erro, tente novamente',
            })
            setTimeout(() => {
                router.push('/autenticacao/esqueci_senha')
            })
        } else {
            const response = await changePassword(email, code, values.password1)
            if (response.ok) {
                toast({
                    title: 'Sucesso',
                    description:
                        'Senha atualizada com sucesso, redirecionando...',
                })
                setTimeout(() => {
                    router.push('/autenticacao/entrar')
                }, 3000)
            } else {
                toast({
                    title: 'Erro',
                    description: 'Ocorreu um erro, tente novamente',
                })
            }
        }
    }

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex w-full flex-col items-center justify-center space-y-8"
            >
                <div className="flex w-[77%] flex-col space-y-4 md:w-[60%] lg:w-[45%]">
                    <FormField
                        control={form.control}
                        name="password1"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <Input
                                        className="w-full"
                                        placeholder="Crie uma nova senha"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage className="ml-2" {...field} />
                                <FormDescription>
                                    A senha deve ter no mínimo 8 caracteres, e
                                    conter pelo menos um número
                                </FormDescription>
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="password2"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <Input
                                        className="w-full"
                                        placeholder="Repetir nova senha"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage className="ml-2" {...field} />
                            </FormItem>
                        )}
                    />
                </div>
                <div className="grid grid-cols-2 gap-9 text-center md:gap-14 lg:gap-20">
                    <Link href="/autenticacao/esqueci_senha" className="w-full">
                        <Button type="button" variant="outline">
                            Cancelar
                        </Button>
                    </Link>
                    <Button type="submit" variant="default">
                        Atualizar
                    </Button>
                </div>
            </form>
        </Form>
    )
}

export default ResetPassword2
