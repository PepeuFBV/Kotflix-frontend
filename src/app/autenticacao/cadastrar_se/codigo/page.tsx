import EmailCodeForm2 from '@/components/core/Forms/EmailCodeForm2'

export default function Codigo() {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center space-y-6">
            <p className="text-center text-2xl lg:text-4xl">Insira o código</p>
            <EmailCodeForm2 />
        </div>
    )
}
