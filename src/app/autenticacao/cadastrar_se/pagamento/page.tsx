import PaymentForm from '@/components/core/Forms/PaymentForm'

export default function Pagamento() {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center space-y-6">
            <div className="flex flex-col px-3 md:px-0">
                <p className="text-center text-2xl lg:text-4xl">
                    Selecione sua forma de pagamento
                </p>
                <p className="text-center text-lg lg:text-xl">
                    Não se preocupe, o primeiro mês é da nossa conta!
                </p>
            </div>
            <PaymentForm />
        </div>
    )
}
