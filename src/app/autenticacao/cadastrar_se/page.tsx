import { Input } from '@/components/ui/input'

export default function Cadastrar_se() {
    return (
        <div className="flex min-h-screen w-full items-center space-x-4 p-24">
            <div className="flex h-full w-full flex-col items-center justify-center">
                <p className="mr-72 pr-16 text-base">Só mais um pouco</p>
                <p className="text-2xl">
                    Comece digitando um email e uma senha
                </p>
                <div className="mt-8">
                    <Input type="email" placeholder="Email" />
                    <div className="">
                        <Input type="password" placeholder="Senha" />
                        <Input type="password" placeholder="Confirme a senha" />
                    </div>
                </div>
                <div className="mt-6">
                    <button>Pronto</button>
                    <button>Cancelar</button>
                </div>
            </div>
        </div>
    )
}
