'use client'

import { useRouter } from 'next/navigation'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { sendEmailCode } from '@/services/auth/send-email-code'
import { Input } from '@/components/ui/input'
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
})

export default function ResetPassword1() {
    const router = useRouter()

    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: {
            email: '',
        },
    })

    const onSubmit = (values: z.infer<typeof schema>) => {
        if (sendEmailCode(values.email)) {
            router.push('/autenticacao/esqueci_senha/codigo')
        } else {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Email inválido',
            })
        }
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
                            </FormItem>
                        )}
                    />
                </div>
                <div className="grid grid-cols-2 gap-6 text-center">
                    <div className="flex flex-col items-center">
                        <Link href="/autenticacao/entrar" className="w-full">
                            {/* needs type of "button" to ignore ENTER key press */}
                            <Button
                                variant="default"
                                type="button"
                                className="w-[80%]"
                            >
                                Voltar
                            </Button>
                        </Link>
                    </div>
                    <div className="flex flex-col items-center">
                        <Button
                            type="submit"
                            variant="default"
                            className="w-[80%]"
                        >
                            Enviar
                        </Button>
                    </div>
                </div>
            </form>
        </Form>
    )
}
