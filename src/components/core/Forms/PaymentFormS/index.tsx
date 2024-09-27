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

const PaymentForm = () => {
    const schema = z.object({
        payment: z.string({
            required_error: 'Por favor escolha uma forma de pagamento',
        }),
    })

    const form = useForm<z.infer<typeof schema>>({
        resolver: zodResolver(schema),
        defaultValues: {
            payment: '',
        },
    })

    function onSubmit(data: z.infer<typeof schema>) {
        console.log(data)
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
                                {form.getValues('payment') ||
                                    'Selecione a forma de pagamento'}
                            </SelectValue>
                        </SelectTrigger>
                        <SelectContent>
                            <SelectItem value="Cartão de crédito">
                                Cartão de crédito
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
                            Próxima cobrança: xx/xx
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
