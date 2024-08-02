import EmailCodeForm from '@/components/core/Forms/EmailCodeForm'

export default function Codigo() {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center space-y-6">
            <p className="text-center text-3xl lg:text-4xl">Recuperar Senha</p>
            <EmailCodeForm />
        </div>
    )
}
