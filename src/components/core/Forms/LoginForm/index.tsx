'use client'

import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import login from '@/services/auth/login'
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

const schema = z.object({
    email: z
        .string({ message: 'Email inválido' })
        .email({ message: 'Email inválido' }),
    password: z.string().min(1, { message: 'Senha inválida' }),
})

const LoginForm = () => {
    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: {
            // needed to avoid empty submit call
            email: '',
            password: '',
        },
    })

    // calls the api request to login
    async function onSubmit(values: z.infer<typeof schema>) {
        if (await login(values.email, values.password)) {
            // take user to the dashboard
        } else {
            toast({
                title: 'Erro ao fazer login',
                description: 'Email ou senha incorretos, tente novamente',
            })
        }
    }

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex w-[77%] flex-col space-y-5 md:w-[60%] lg:w-[45%]"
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
                                    <label className="flex cursor-pointer space-x-1">
                                        <Checkbox className="ml-1" />
                                        <p className="text-xs">
                                            Lembrar de mim
                                        </p>
                                    </label>
                                    <Button
                                        variant="link"
                                        className="m-0 mr-1 items-start p-0"
                                    >
                                        <Link href="/autenticacao/esqueci_senha">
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
                        <Link
                            href="/autenticacao/cadastrar_se"
                            className="w-[80%]"
                        >
                            <Button
                                variant="default"
                                type="button"
                                className="w-full"
                            >
                                Criar conta
                            </Button>
                        </Link>
                    </div>
                    <div className="flex flex-col items-center">
                        <p className="invisible mb-[0.1rem] text-xs">
                            Não tem uma conta?
                        </p>
                        <Button type="submit" className="w-[80%]">
                            Entrar
                        </Button>
                    </div>
                </div>
            </form>
        </Form>
    )
}

export default LoginForm
