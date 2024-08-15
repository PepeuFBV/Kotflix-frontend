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
import { useEffect, useState } from 'react'
import changePassword from '@/services/auth/change-password'
import { motion } from 'framer-motion'
import { getCookies } from '@/services/cookies/cookies'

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
    const code = cookies
        ?.find((cookie) => cookie.includes('code'))
        ?.split('=')[1]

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
                                    conter pelo menos um número e um símbolo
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
                <div className="flex w-full items-center justify-center space-x-7 text-center lg:space-x-16">
                    <div className="w-[25%] py-6 md:w-[15%] md:py-0">
                        <Link
                            href="/autenticacao/esqueci_senha"
                            className="w-full text-xs md:text-sm"
                        >
                            <Button
                                type="button"
                                variant="outline"
                                className="w-full"
                            >
                                Cancelar
                            </Button>
                        </Link>
                    </div>
                    <motion.div
                        className="w-[25%] py-6 md:w-[15%] md:py-0"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 1 }}
                    >
                        <Button
                            type="submit"
                            variant="default"
                            className="w-full text-xs md:text-sm"
                        >
                            Atualizar
                        </Button>
                    </motion.div>
                </div>
            </form>
        </Form>
    )
}

export default ResetPassword2
