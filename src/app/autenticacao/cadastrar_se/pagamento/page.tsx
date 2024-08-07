import PaymentForm from '@/components/core/Forms/PaymentForm'
import { Steps } from '@/components/ui/steps'

export default function Pagamento() {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center">
            <Steps current={3} size="small" className="absolute mb-[33rem]" />
            <div className="mt-20 flex w-full flex-col space-y-8 md:mt-0">
                <div className="flex w-full flex-col px-3 md:px-0">
                    <p className="text-center text-2xl lg:text-4xl">
                        Selecione sua forma de pagamento
                    </p>
                    <p className="text-center text-base lg:text-xl">
                        Não se preocupe, o primeiro mês é da nossa conta!
                    </p>
                </div>
                <PaymentForm />
            </div>
        </div>
    )
}
