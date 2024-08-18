import ResetPassword1 from '@/components/core/Forms/ResetPassword/reset-1'

export default function EsqueciSenha() {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center space-y-4">
            <p className="text-center text-2xl md:mb-3 md:text-4xl lg:mb-4 lg:text-4xl">
                Recuperar a sua senha
            </p>
            <ResetPassword1 />
        </div>
    )
}
