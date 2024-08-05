'use client'

import {
    Form,
    FormControl,
    FormDescription,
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
import { Country } from './countries'
import { countries } from './countries'
import { useState } from 'react'

type PaymentMethod = {
    cardName: string
    cardNumber: string
    cardExpirationMonth: string
    cardExpirationYear: string
    cardCVV: string
    country: string
    cpf: string
}

const schema = z.object({
    cardName: z.string().min(1, { message: 'Nome do cartão inválido' }),
    cardNumber: z.string().min(1, { message: 'Número do cartão inválido' }),
    cardExpirationMonth: z
        .string()
        .min(1, { message: 'Data de expiração inválida' })
        .max(2, { message: 'Data de expiração inválida' }),
    cardExpirationYear: z
        .string()
        .min(1, { message: 'Data de expiração inválida' })
        .max(2, { message: 'Data de expiração inválida' }),
    cardCVV: z.string().min(1, { message: 'CVV inválido' }),
    country: z.string().min(1, { message: 'País inválido' }),
    cpf: z.string().min(11, { message: 'CPF inválido' }),
})

const PaymentForm = () => {
    const router = useRouter()

    const [selectedCountry, setSelectedCountry] = useState('')

    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: {
            cardName: '',
            cardNumber: '',
            cardExpirationMonth: '',
            cardExpirationYear: '',
            cardCVV: '',
            country: '',
            cpf: '',
        },
    })

    async function onSubmit(values: z.infer<typeof schema>) {
        if (true /*await register(email, password, values)*/) {
            router.push('/autenticacao/cadastrar_se/confirmacao')
        } else {
            toast({
                title: 'Erro ao fazer cadastro',
                description: 'Erro na conexão com o servidor, tente novamente',
            })
        }
    }

    return (
        <Form {...form}>
            <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="flex w-[77%] flex-col space-y-5 md:w-[60%] lg:w-[35%]"
            >
                <div className="flex w-full flex-col space-y-2">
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
                                <FormMessage className="ml-2" />
                            </FormItem>
                        )}
                    />
                    <div className="flex space-x-1">
                        <FormField
                            control={form.control}
                            name="cardExpirationMonth"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input
                                            type="text"
                                            id="cardExpirationMonth"
                                            placeholder="MM"
                                            maxLength={2}
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage className="ml-2" />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="cardExpirationYear"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input
                                            type="text"
                                            id="cardExpirationYear"
                                            placeholder="YY"
                                            maxLength={2}
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage className="ml-2" />
                                </FormItem>
                            )}
                        />
                        <FormField
                            control={form.control}
                            name="cardCVV"
                            render={({ field }) => (
                                <FormItem>
                                    <FormControl>
                                        <Input
                                            type="password"
                                            id="cardCVV"
                                            placeholder="CVV"
                                            maxLength={3}
                                            {...field}
                                        />
                                    </FormControl>
                                    <FormMessage className="ml-2" />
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
                                    <FormControl>
                                        <Select>
                                            <SelectTrigger>
                                                <SelectValue placeholder="País" />
                                            </SelectTrigger>
                                            <SelectContent>
                                                {countries.map((country) => (
                                                    <SelectItem
                                                        key={country.val}
                                                        value={country.val}
                                                    >
                                                        {country.name}
                                                    </SelectItem>
                                                ))}
                                            </SelectContent>
                                        </Select>
                                    </FormControl>
                                    <FormMessage className="ml-2" />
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
                                    <FormMessage className="ml-2" />
                                </FormItem>
                            )}
                        />
                    </div>
                </div>
                <div className="flex w-full space-x-3 md:space-x-9">
                    <Button type="button" variant="outline" className="w-full">
                        Voltar
                    </Button>
                    <Button type="submit" variant="default" className="w-full">
                        Continuar
                    </Button>
                </div>
            </form>
        </Form>
    )
}

export default PaymentForm
