import { z } from 'zod'
import { Form } from '@/components/ui/form'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'
import { MdOutlineSettings } from 'react-icons/md'
import { Button } from '@/components/ui/button'
import { useEffect, useState } from 'react'
import { toast } from '@/components/ui/use-toast'
import axiosInstance, { setAuthToken } from '@/services/axios/axios-instance'
import { setSessionStorage } from '@/services/session-storage/session-data'

const PaymentForm = () => {
    const [payment, setPayment] = useState<string>()

    useEffect(() => {
        getPayment()
    }, [])

    const schema = z.object({
        payment: z.string({
            required_error: 'Por favor escolha uma forma de pagamento',
        }),
    })

    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: {
            payment: payment || '',
        },
    })

    function onSubmit(data: z.infer<typeof schema>) {
        axiosInstance
            .get('user/auth/send_payment', {})
            .then((response) => {
                setSessionStorage('token', response.data.token)
                setAuthToken(response.data.token)
                setPayment(response.data)
            })
            .catch((error) => {
                if (error.status === 401) {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Sessão expirada',
                    })
                    // router.push('/entrar')
                } else {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Erro ao buscar perfil',
                    })
                }
            })
    }

    function getPayment() {
        axiosInstance
            .get('user/get_payment', {})
            .then((response) => {
                setPayment(response.data)
            })
            .catch((error) => {
                if (error.status === 401) {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Sessão expirada',
                    })
                    // router.push('/entrar')
                } else {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Erro ao buscar perfil',
                    })
                }
            })
    }

    return (
        <div className="w-full text-left">
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    id="payment-form"
                    className="flex w-full flex-col space-y-2 px-5 text-left"
                >
                    <p className="text-lg">Forma de pagamento atual:</p>
                    <Select {...form}>
                        <SelectTrigger>
                            <SelectValue>
                                {form.getValues('payment') || payment}
                            </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Cartão de Crédito">
                                Cartão de Crédito
                            </SelectItem>
                            <SelectItem value="Cartão de Débito">
                                Cartão de Débito
                            </SelectItem>
                            <SelectItem value="Boleto">Boleto</SelectItem>
                        </SelectContent>
                    </Select>
                    <div className="mt-4 flex flex-wrap items-center justify-center space-x-2 space-y-2 sm:justify-between">
                        <Button
                            size="sm"
                            onClick={() => console.log('Alterar')}
                            variant="destructive"
                            className="my-1"
                        >
                            Cancelar plano
                        </Button>
                        <span className="my-1 text-sm">
                            Próxima cobrança: 18/11
                        </span>
                        <Button
                            className="my-1 flex items-center justify-center space-x-1"
                            size="sm"
                            onClick={() => console.log('Alterar')}
                            variant="secondary"
                        >
                            <MdOutlineSettings size={15} />
                            <p>Alterar</p>
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    )
}

export default PaymentForm
