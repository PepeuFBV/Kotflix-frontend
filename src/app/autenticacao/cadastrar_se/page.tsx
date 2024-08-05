import RegisterForm from '@/components/core/Forms/RegisterForm'

export default function CadastrarSe() {
    return (
        <div className="flex min-h-screen w-full items-center">
            <div className="flex h-full w-full flex-col items-center justify-center space-y-9">
                <div className="flex flex-col items-center px-8 md:px-0">
                    <p className="text-sm md:self-start md:text-base">
                        Só mais um pouco
                    </p>
                    <p className="ml-4 text-xl md:text-2xl">
                        Comece digitando um email e uma senha
                    </p>
                </div>
                <RegisterForm />
            </div>
        </div>
    )
}
