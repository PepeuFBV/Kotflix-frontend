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
import { motion } from 'framer-motion'
import {
    getSessionStorage,
    setSessionStorage,
} from '@/services/session-storage/session-data'
import { useEffect } from 'react'
import axiosInstance, { setAuthToken } from '@/services/axios/axios-instance'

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

// for cadastrar_se page
const RegisterForm = () => {
    const router = useRouter()

    useEffect(() => {
        const hasConfirmedCode = getSessionStorage('signup-confirmedCode')
        if (hasConfirmedCode) {
            router.push('/cadastrar_se/pagamento')
        } else {
            const email = getSessionStorage('signup')
            // gets email from '/' path
            if (email) {
                form.setValue('email', email)
            }
        }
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
        setAuthToken(null)
        axiosInstance
            .post('user/auth/register', {
                email: values.email,
                password: values.password1,
            })
            .then((res) => {
                toast({
                    title: 'Sucesso',
                    description: 'Cadastro realizado com sucesso',
                })
                setAuthToken(res.data.token)
                setTimeout(() => {
                    setSessionStorage('signup', values.email)
                    router.push('/cadastrar_se/codigo')
                }, 200)
                return res.data
            })
            .catch((err) => {
                if (err.response.status === 409) {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Usuário com esse email já existe',
                    })
                    setTimeout(() => {
                        setSessionStorage('user-exists', values.email)
                        router.push('/entrar')
                    }, 200)
                } else if (err.response.status === 401) {
                    // for debbuging purposes
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Usuário não autorizado',
                    })
                } else {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Erro na conexão com o servidor',
                    })
                }
            })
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
