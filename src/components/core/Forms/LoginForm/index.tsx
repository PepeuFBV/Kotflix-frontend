'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import { Button } from '@/components/ui/button'
import Link from 'next/link'
import {
    Form,
    FormField,
    FormItem,
    FormControl,
    FormMessage,
} from '@/components/ui/form'
import { toast } from '@/components/ui/use-toast'
import { useRouter } from 'next/navigation'
import { motion } from 'framer-motion'
import { sendCookies } from '@/services/cookies/cookies'
import { getCookies, clearCookies } from '@/services/cookies/cookies'
import { Cookie } from '@/services/cookies/cookie'
import { useEffect, useState } from 'react'
import { setSessionStorage } from '@/services/session-storage/session-data'
import axiosInstance, { setAuthToken } from '@/services/axios/axios-instance'

const schema = z.object({
    email: z
        .string({ message: 'Email inválido' })
        .email({ message: 'Email inválido' }),
    password: z.string().min(1, { message: 'Senha inválida' }),
})

const LoginForm = () => {
    const router = useRouter()

    const [rememberMe, setRememberMe] = useState<boolean>(false)
    const [hasCookies, setHasCookies] = useState<boolean>(false)
    const [cookies, setCookies] = useState<string[] | null>(null)

    useEffect(() => {
        // if the user already tried to register, but the email already exists, take the user to the login page with the email filled in
        const email = sessionStorage.getItem('signup-token')
        if (email) {
            form.setValue('email', email)
            sessionStorage.removeItem('signup')
        }
    }, [])

    useEffect(() => {
        // fetch the cookies to check if the user has a saved login
        const fetchCookies = async () => {
            const cookiesArray = await getCookies()
            setCookies(cookiesArray)
            if (cookiesArray.length > 0) {
                setHasCookies(true)
                setRememberMe(true)
            }
        }
        fetchCookies()
    }, [])

    const email = cookies
        ?.find((cookie) => cookie.includes('email'))
        ?.split('=')[1]
    const password = cookies
        ?.find((cookie) => cookie.includes('password'))
        ?.split('=')[1]

    useEffect(() => {
        // set the cookies (if present) to the values to the form
        if (hasCookies && email && password) {
            form.setValue('email', email)
            form.setValue('password', password)
        }
    }, [hasCookies, email, password])

    const handleRememberMe = () => {
        setRememberMe(!rememberMe)
    }

    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: {
            // needed to avoid empty submit call
            email: '',
            password: '',
        },
    })

    function saveCurrentLogin() {
        const cookies: Cookie[] = [
            {
                name: 'email',
                value: form.getValues('email'),
                expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
            },
            {
                name: 'password',
                value: form.getValues('password'),
                expires: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // 30 days
            },
        ]
        sendCookies(cookies, '/entrar')
    }

    function clearSavedLogin() {
        clearCookies('/entrar')
    }

    // calls the api request to login
    async function onSubmit(values: z.infer<typeof schema>) {
        setAuthToken(null) // clear the token to avoid conflicts
        axiosInstance
            .post('user/auth/login', {
                email: values.email,
                password: values.password,
            })
            .then((response) => {
                toast({
                    title: 'Sucesso',
                    description: 'Login efetuado com sucesso',
                    duration: 1000,
                })
                if (rememberMe) {
                    saveCurrentLogin()
                } else {
                    // if the user unchecks the remember me checkbox, clear the previously saved login
                    clearSavedLogin()
                }

                sessionStorage.clear()
                setAuthToken(response.data.token)
                setSessionStorage('token', response.data.token) // for page reloading, will be saved in local storage inside of profiles page
                if (!response.data.claims.hasConfirmedEmail) {
                    toast({
                        description: 'Confirme seu email para continuar',
                    })
                    setSessionStorage('signup', values.email)
                    setTimeout(() => {
                        router.push('/cadastrar_se/codigo')
                    }, 250)
                } else if (!response.data.claims.hasConfirmedPayment) {
                    toast({
                        description: 'Confirme seu pagamento para continuar',
                    })
                    setSessionStorage('signup', values.email)
                    setSessionStorage('signup-confirmedCode', 'true')
                    setTimeout(() => {
                        router.push('/cadastrar_se/pagamento')
                    }, 250)
                } else {
                    setTimeout(() => {
                        router.push('/perfis')
                    }, 250)
                }
            })
            .catch((error) => {
                console.log(error)
                if (error.response.status === 401) {
                    // either email not confirmed or payment not confirmed
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Sessão expirada',
                    })
                    setAuthToken('')
                } else if (error.response.status === 404) {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Email ou senha incorretos',
                    })
                }
            })
    }

    const handleGoogleLogin = () => {
        router.push('http://localhost:8080/oauth2/authorization/google')
    }

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex w-[77%] flex-col space-y-5 md:w-[60%] lg:w-[45%]"
                id="login-form"
            >
                <div className="flex w-full flex-col space-y-5">
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <Input
                                        type="email"
                                        id="email"
                                        placeholder="Email"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage className="ml-2" />
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                            <div className="flex flex-col space-y-2">
                                <FormItem>
                                    <FormControl>
                                        <Input
                                            type="password"
                                            id="password"
                                            placeholder="Sua senha"
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage className="ml-2" />
                                </FormItem>
                                <div className="flex justify-between">
                                    <label className="flex">
                                        <div className="flex h-1/2 w-full cursor-pointer justify-center space-x-1">
                                            <Checkbox
                                                className="ml-1"
                                                checked={rememberMe}
                                                onClick={handleRememberMe}
                                            />
                                            <p className="text-xs">
                                                Lembrar de mim
                                            </p>
                                        </div>
                                    </label>

                                    <Button
                                        variant="link"
                                        className="m-0 mr-1 items-start p-0"
                                    >
                                        <Link href="/esqueci_senha">
                                            Esqueci minha senha
                                        </Link>
                                    </Button>
                                </div>
                            </div>
                        )}
                    />
                </div>
                <div className="grid grid-cols-2 gap-6 text-center">
                    <div className="flex flex-col items-center">
                        <p className="mb-[0.1rem] text-xs">
                            Não tem uma conta?
                        </p>
                        <motion.div
                            className="w-[80%]"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 1 }}
                        >
                            <Link href="/cadastrar_se" className="w-full">
                                <Button
                                    variant="default"
                                    type="button"
                                    className="w-full"
                                >
                                    Criar conta
                                </Button>
                            </Link>
                        </motion.div>
                    </div>
                    <div className="flex flex-col items-center">
                        <p className="invisible mb-[0.1rem] text-xs">
                            Não tem uma conta?
                        </p>
                        <motion.div
                            className="w-[80%]"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 1 }}
                        >
                            <Button type="submit" className="w-full">
                                Entrar
                            </Button>
                        </motion.div>
                    </div>
                    <div className="col-span-2 flex items-center justify-center">
                        <motion.div
                            className="flex flex-col items-center"
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 1 }}
                        >
                            <Button onClick={handleGoogleLogin}>
                                Login com Google
                            </Button>
                        </motion.div>
                    </div>
                </div>
            </form>
        </Form>
    )
}

export default LoginForm
