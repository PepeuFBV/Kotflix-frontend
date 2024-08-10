import EmailCodeForm2 from '@/components/core/Forms/EmailCodeForm2'
import { Steps } from '@/components/ui/steps'

export default function Codigo() {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center">
            <Steps current={2} size="small" className="absolute mb-[33rem]" />
            <div className="flex w-full flex-col space-y-6">
                <p className="text-center text-2xl lg:text-4xl">
                    Insira o código
                </p>
                <EmailCodeForm2 />
            </div>
        </div>
    )
}
