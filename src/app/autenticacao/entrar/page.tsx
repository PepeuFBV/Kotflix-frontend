import LoginForm from '@/components/core/Forms/LoginForm'

export default function Entrar() {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center space-y-6">
            <p className="mb-[0.35rem] text-center text-3xl md:mb-3 md:text-4xl lg:mb-4">
                Entre na sua conta
            </p>
            <LoginForm />
        </div>
    )
}
