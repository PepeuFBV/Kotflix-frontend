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

const createFormSchema = (form: any) => {
    z.object({
        newPassword1: z.string().min(6, {
            message: 'Preencha com uma nova senha',
        }),
        newPassword2: z
            .string()
            .min(6, {
                message: 'Preencha com a mesma senha',
            })
            .refine((data) => data === form.getValues().newPassword1, {
                message: 'As senhas não são iguais',
            }),
    })
}

const ResetPassword2 = () => {
    const router = useRouter()

    const form = useForm()
    const FormSchema = createFormSchema(form)

    const onSubmit = (values: any) => {
        // send new password to server
    }

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex w-full flex-col items-center justify-center space-y-6"
            >
                <div className="flex w-[77%] flex-col space-y-4 md:w-[60%] lg:w-[45%]">
                    <FormField
                        control={form.control}
                        name="newPassword1"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <Input
                                        className="w-full"
                                        placeholder="Crie uma nova senha"
                                    />
                                </FormControl>
                            </FormItem>
                        )}
                    />
                    <FormField
                        control={form.control}
                        name="newPassword2"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <Input
                                        className="w-full"
                                        type="email"
                                        placeholder="Repetir nova senha"
                                    />
                                </FormControl>
                            </FormItem>
                        )}
                    />
                </div>
                <div className="grid grid-cols-2 gap-9 text-center md:gap-14 lg:gap-20">
                    <Button variant="default">
                        <Link href="/autenticacao/esqueci_senha">Cancelar</Link>
                    </Button>
                    <Button type="submit">Atualizar</Button>
                </div>
            </form>
        </Form>
    )
}

export default ResetPassword2
