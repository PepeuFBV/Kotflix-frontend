import { Input } from '@/components/ui/input';

export default function Cadastrar_se() {

    return (
        <div className="flex min-h-screen items-center w-full space-x-4 p-24">
            <div className="w-full h-full flex flex-col items-center justify-center">
                <p className="text-base pr-16 mr-72">Só mais um pouco</p>
                <p className="text-2xl">Comece digitando um email e uma senha</p>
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
    );
}