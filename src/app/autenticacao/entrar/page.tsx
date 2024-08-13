import LoginForm from '@/components/core/Forms/LoginForm'
import { cookies } from 'next/headers'

export default function Entrar() {
    const cookieStore = cookies()
    const name = cookieStore.get('name')?.value || 'Você não está logado'

    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center space-y-6">
            <p className="mb-[0.35rem] text-center text-2xl md:mb-3 md:text-4xl lg:mb-4">
                Entre na sua conta, {name}
            </p>
            <LoginForm />
        </div>
    )
}
