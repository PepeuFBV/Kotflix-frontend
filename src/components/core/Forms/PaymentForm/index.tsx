'use client'

import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from '@/components/ui/form'
import { Button } from '@/components/ui/button'
import { z } from 'zod'
import { useForm } from 'react-hook-form'
import { toast } from '@/components/ui/use-toast'
import { zodResolver } from '@hookform/resolvers/zod'
import { useRouter } from 'next/navigation'
import { Input } from '@/components/ui/input'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { countries } from './countries'
import Link from 'next/link'
import { motion } from 'framer-motion'
import { getSessionStorage } from '@/services/session-storage/session-data'
import { useEffect, useState } from 'react'
import registerPaymentMethod from '@/services/auth/register-payment'
import PaymentSelector from '@/components/core/Forms/PaymentForm/PaymentSelector'

const schema = z
    .object({
        cardName: z
            .string({ message: 'Insira um nome' })
            .min(5, { message: 'Nome do cartão inválido' }),
        cardNumber: z.coerce.number({ message: 'Número de cartão inválido' }),
        cardExpirationMonth: z.coerce
            .number({ message: 'Data de expiração inválida' })
            .min(2, { message: 'Data de expiração inválida' }),
        cardExpirationYear: z.coerce
            .number({ message: 'Data de expiração inválida' })
            .min(2, { message: 'Data de expiração inválida' }),
        cardCVV: z.coerce
            .number({ message: 'CVV inválido' })
            .min(3, { message: 'CVV inválido' }),
        country: z.string({ message: 'Selecione um país' }),
        cpf: z.coerce
            .number({ message: 'CPF inválido' })
            .min(11, { message: 'CPF inválido' }),
    })
    .superRefine(({ cardExpirationMonth, cardExpirationYear }, ctx) => {
        if (cardExpirationMonth > 12 || cardExpirationMonth < 1) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: 'Mês inválido',
                path: ['cardExpirationMonth'],
            })
        }
        if (cardExpirationYear < 21) {
            ctx.addIssue({
                code: z.ZodIssueCode.custom,
                message: 'Ano inválido',
                path: ['cardExpirationYear'],
            })
        }
    })

const PaymentForm = () => {
    const router = useRouter()

    const [token, setToken] = useState<string>('')

    useEffect(() => {
        const fetchData = async () => {
            const token = getSessionStorage('signup-token')
            if (!token) {
                router.push('/cadastrar_se/codigo')
            } else {
                setToken(token)
            }
        }
        fetchData()
    }, [])

    const paymentMethods: string[] = [
        'Cartão de Crédito',
        'Cartão de Débito',
        'Pix',
    ]
    const [paymentMethod, setPaymentMethod] = useState<string>('')
    const handlePaymentMethod = (method: string) => {
        setPaymentMethod(method)
    }

    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
    })

    async function onSubmit(values: z.infer<typeof schema>) {
        try {
            if (paymentMethod === '') {
                // check if payment method is selected
                toast({
                    variant: 'destructive',
                    title: 'Erro',
                    description: 'Selecione um método de pagamento',
                })
                return
            }

            if (!token) {
                toast({
                    variant: 'destructive',
                    title: 'Erro',
                    description: 'Ocorreu um erro, tente novamente',
                })
                setTimeout(() => {
                    router.push('/cadastrar_se/codigo')
                }, 1000)
            } else {
                const selectedMethod = paymentMethod

                const response = await registerPaymentMethod(
                    token as string,
                    selectedMethod
                )
                if (response.status === 200) {
                    toast({
                        title: 'Sucesso',
                        description: 'Método de pagamento salvo com sucesso',
                    })
                    setTimeout(() => {
                        sessionStorage.clear()
                        sessionStorage.setItem('token', token as string)
                        router.push('/cadastrar_se/confirmacao')
                    }, 1000)
                } else {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Erro ao salvar os dados de pagamento',
                    })
                    console.log(response)
                }
            }
        } catch (error) {
            if (error instanceof Error) {
                toast({
                    variant: 'destructive',
                    title: 'Erro',
                    description: 'Erro na conexão com o servidor',
                })
            }
        }
    }

    return (
        <div className="flex w-full flex-col items-center justify-center space-y-3">
            <PaymentSelector
                paymentMethods={paymentMethods}
                handlePaymentMethod={handlePaymentMethod}
            />
            <div className="flex w-full flex-col items-center justify-center space-y-8">
                <Form {...form}>
                    <form
                        onSubmit={form.handleSubmit(onSubmit)}
                        className="flex w-full flex-col items-center justify-center space-y-8"
                    >
                        <div className="flex w-[85%] flex-col space-y-2 md:w-[44%] lg:w-[36%]">
                            <FormField
                                control={form.control}
                                name="cardName"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormControl>
                                            <Input
                                                type="text"
                                                id="cardName"
                                                placeholder="Nome completo no cartão"
                                                {...field}
                                            />
                                        </FormControl>
                                    </FormItem>
                                )}
                            />
                            <FormField
                                control={form.control}
                                name="cardNumber"
                                render={({ field }) => (
                                    <FormItem>
                                        <FormControl>
                                            <Input
                                                type="text"
                                                id="cardNumber"
                                                placeholder="Número do cartão"
                                                {...field}
                                            />
                                        </FormControl>
                                        <FormMessage
                                            className="ml-2"
                                            {...field}
                                        />
                                    </FormItem>
                                )}
                            />
                            <div className="flex w-full space-x-1">
                                <div className="flex w-[85%] space-x-1">
                                    <FormField
                                        control={form.control}
                                        name="cardExpirationMonth"
                                        render={({ field }) => (
                                            <FormItem className="w-full">
                                                <FormControl>
                                                    <Input
                                                        type="text"
                                                        id="cardExpirationMonth"
                                                        placeholder="MM"
                                                        maxLength={2}
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage
                                                    className="ml-2"
                                                    {...field}
                                                />
                                            </FormItem>
                                        )}
                                    />
                                    <FormField
                                        control={form.control}
                                        name="cardExpirationYear"
                                        render={({ field }) => (
                                            <FormItem className="w-full">
                                                <FormControl>
                                                    <Input
                                                        type="text"
                                                        id="cardExpirationYear"
                                                        placeholder="YY"
                                                        maxLength={2}
                                                        {...field}
                                                    />
                                                </FormControl>
                                                <FormMessage
                                                    className="ml-2"
                                                    {...field}
                                                />
                                            </FormItem>
                                        )}
                                    />
                                </div>
                                <FormField
                                    control={form.control}
                                    name="cardCVV"
                                    render={({ field }) => (
                                        <FormItem className="w-[15%]">
                                            <FormControl>
                                                <Input
                                                    type="password"
                                                    id="cardCVV"
                                                    placeholder="CVV"
                                                    maxLength={3}
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage
                                                className="ml-2"
                                                {...field}
                                            />
                                        </FormItem>
                                    )}
                                />
                            </div>
                            <div className="flex w-full space-x-2">
                                <FormField
                                    control={form.control}
                                    name="country"
                                    render={({ field }) => (
                                        <FormItem className="w-1/2">
                                            <Select
                                                onValueChange={field.onChange}
                                            >
                                                <FormControl>
                                                    <SelectTrigger>
                                                        <SelectValue placeholder="País" />
                                                    </SelectTrigger>
                                                </FormControl>
                                                <SelectContent>
                                                    {countries.map(
                                                        (country) => (
                                                            <SelectItem
                                                                key={
                                                                    country.val
                                                                }
                                                                value={
                                                                    country.val
                                                                }
                                                            >
                                                                {country.name}
                                                            </SelectItem>
                                                        )
                                                    )}
                                                </SelectContent>
                                            </Select>
                                            <FormMessage
                                                className="ml-2"
                                                {...field}
                                            />
                                        </FormItem>
                                    )}
                                />
                                <FormField
                                    control={form.control}
                                    name="cpf"
                                    render={({ field }) => (
                                        <FormItem className="w-1/2">
                                            <FormControl>
                                                <Input
                                                    type="text"
                                                    id="cpf"
                                                    placeholder="CPF"
                                                    maxLength={11}
                                                    {...field}
                                                />
                                            </FormControl>
                                            <FormMessage
                                                className="ml-2"
                                                {...field}
                                            />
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
                                        className="w-full"
                                        variant="outline"
                                    >
                                        Voltar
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
                                    Continuar
                                </Button>
                            </motion.div>
                        </div>
                    </form>
                </Form>
            </div>
        </div>
    )
}

export default PaymentForm
