import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from '@/components/ui/select'

type PaymentSelectorI = {
    paymentMethods: string[]
    handlePaymentMethod: (paymentMethod: string) => void
}

const PaymentSelector: React.FC<PaymentSelectorI> = ({
    paymentMethods,
    handlePaymentMethod,
}) => {
    return (
        <div>
            <Select onValueChange={handlePaymentMethod}>
                <SelectTrigger className="w-64">
                    <SelectValue
                        placeholder="Escolha a forma de pagamento"
                        className="text-start"
                    />
                </SelectTrigger>
                <SelectContent>
                    {paymentMethods.map((method, index) => (
                        <SelectItem key={index} value={method}>
                            {method}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>
        </div>
    )
}

export default PaymentSelector
