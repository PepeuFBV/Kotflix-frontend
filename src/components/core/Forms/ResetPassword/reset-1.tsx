'use client'

import { useRouter } from 'next/navigation'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import createCode from '@/services/auth/create-code'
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
import userExists from '@/services/auth/user-exists'
import { motion } from 'framer-motion'
import { useState } from 'react'
import { Spinner } from '@/components/ui/spinner'

const schema = z.object({
    email: z
        .string({ message: 'Email inválido' })
        .email({ message: 'Email inválido' }),
})

export default function ResetPassword1() {
    const router = useRouter()

    const [loading, setLoading] = useState<boolean>(false)

    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: {
            email: '',
        },
    })

    const onSubmit = async (values: z.infer<typeof schema>) => {
        setLoading(true)
        try {
            const responseEmailExists = await userExists(values.email)
            if (responseEmailExists === 200) {
                // user exists in the system

                const response = await createCode(values.email) // creates code in backend by sending email
                if (!response) {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Erro na conexão com o servidor',
                    })
                } else {
                    toast({
                        title: 'Sucesso',
                        description: 'Email enviado com sucesso',
                    })
                    setTimeout(() => {
                        sessionStorage.setItem('recovery-email', values.email)
                        router.push(`/esqueci_senha/codigo`)
                    }, 1000)
                }
            } else {
                toast({
                    title: 'Erro',
                    description: 'Email inválido',
                })
            }
        } catch (error) {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Erro na conexão com o servidor',
            })
        }
        setLoading(false)
    }

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex w-[77%] flex-col space-y-5 md:w-[60%] lg:w-[45%]"
            >
                <div className="flex w-full flex-col space-y-4">
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <Input
                                        type="email"
                                        placeholder="Email"
                                        {...field}
                                    />
                                </FormControl>
                                <FormMessage className="ml-2" {...field} />
                                <FormDescription className="px-2">
                                    Insira o email cadastrado para que possamos
                                    enviar um código de recuperação
                                </FormDescription>
                            </FormItem>
                        )}
                    />
                </div>
                <div className="grid grid-cols-2 gap-6 text-center">
                    <div className="flex flex-col items-center">
                        <Link href="/entrar" className="w-full">
                            <Button
                                variant="outline"
                                type="button"
                                className="w-[80%]"
                            >
                                Voltar
                            </Button>
                        </Link>
                    </div>
                    <motion.div
                        className="flex flex-col items-center"
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 1 }}
                    >
                        <Button
                            type="submit"
                            variant="default"
                            className={`flex w-[80%] items-center space-x-2 ${loading ? 'cursor-not-allowed' : ''}`}
                            disabled={loading}
                        >
                            <Spinner
                                hidden={!loading}
                                className="flex-shrink-0"
                            />
                            <p>Enviar código</p>
                        </Button>
                    </motion.div>
                </div>
            </form>
        </Form>
    )
}
