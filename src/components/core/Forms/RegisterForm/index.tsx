'use client'

import { Input } from '@/components/ui/input'
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from '@/components/ui/form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { toast } from '@/components/ui/use-toast'
import Link from 'next/link'
import userExists from '@/services/auth/user-exists'
import { motion } from 'framer-motion'
import { sendCookies } from '@/services/cookies/cookies'
import { Cookie } from '@/services/cookies/cookie'
import {
    getSessionStorage,
    setSessionStorage,
} from '@/services/session-storage/session-data'
import { useEffect } from 'react'

const schema = z
    .object({
        email: z.string().email(),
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

const RegisterForm = () => {
    const router = useRouter()

    useEffect(() => {
        const email = getSessionStorage('signup')
        if (email) {
            form.setValue('email', email)
        }
        setSessionStorage('signup', '') // clean up after use
    }, [])

    const form = useForm({
        resolver: zodResolver(schema),
        defaultValues: {
            email: '',
            password1: '',
            password2: '',
        },
    })

    const onSubmit = async (values: any) => {
        try {
            const response = await userExists(values.email)
            if (response.status === 404) {
                // 404 means email is not in use
                const expires = new Date()
                expires.setHours(expires.getHours() + 2) // 2 hour
                const cookies: Cookie[] = [
                    { name: 'email', value: values.email, expires },
                    { name: 'password', value: values.password1, expires },
                ]
                sendCookies(cookies, '/cadastrar_se/codigo')
                router.push(`/cadastrar_se/codigo`)
            } else {
                toast({
                    title: 'Erro',
                    description: 'Erro ao criar conta, email já em uso',
                })
            }
        } catch (error) {
            toast({
                title: 'Erro',
                description:
                    'Erro ao criar conta, sem comunicação com o servidor',
            })
        }
    }

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex w-full flex-col items-center justify-center space-y-5"
            >
                <div className="flex w-[77%] flex-col space-y-5 md:w-[60%] lg:w-[45%]">
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <Input
                                        className="w-full"
                                        placeholder="Email"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage className="ml-2" />
                            </FormItem>
                        )}
                    />
                    <div className="flex w-full flex-col space-y-2">
                        <FormField
                            control={form.control}
                            name="password1"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input
                                            className="w-full"
                                            placeholder="Senha"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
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
                                            placeholder="Confirme a senha"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage />
                                </FormItem>
                            )}
                        />
                    </div>
                </div>
                <div className="flex w-full items-center justify-center space-x-7 text-center lg:space-x-16">
                    <div className="w-[25%] py-6 md:w-[15%] md:py-0">
                        <Link href="/entrar" className="w-full">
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
                            className="w-full"
                        >
                            Cadastrar
                        </Button>
                    </motion.div>
                </div>
            </form>
        </Form>
    )
}

export default RegisterForm
