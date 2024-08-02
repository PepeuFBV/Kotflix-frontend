import ResetPassword2 from '@/components/core/Forms/ResetPassword/reset-2'

export default function AtualizarSenha() {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center space-y-6">
            <p className="mb-4 text-center text-3xl lg:text-4xl">
                Atualizar a sua senha
            </p>
            <ResetPassword2 />
        </div>
    )
}
