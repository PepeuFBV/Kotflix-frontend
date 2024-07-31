import { Input } from '@/components/ui/input'
import { Checkbox } from '@radix-ui/react-checkbox'
import Link from 'next/link'

export default function AtualizarSenha() {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center space-y-6 p-24">
            <p className="mb-4 text-4xl">Atualizar a sua senha</p>
            <div className="flex w-1/3 flex-col space-y-4">
                <Input
                    className="w-full"
                    type="email"
                    placeholder="Crie uma nova senha"
                />
            </div>

            <div className="flex w-1/3 flex-col space-y-4">
                <Input
                    className="w-full"
                    type="email"
                    placeholder="Repetir nova senha"
                />
            </div>

            <div className="grid grid-cols-2 gap-6 text-center">
                <div className="flex flex-col items-center">
                    <Link
                        className="w-full flex-grow rounded-md bg-primary p-3 text-white"
                        href="/autenticacao/entrar"
                    >
                        Voltar
                    </Link>
                </div>
                <div className="flex flex-col items-center">
                    <Link
                        className="w-full flex-grow rounded-md bg-violet-500 p-3 text-white"
                        href="/autenticacao/entrar"
                    >
                        Atualizar senha
                    </Link>
                </div>
            </div>
        </div>
    )
}
