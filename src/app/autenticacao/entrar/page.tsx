import { Input } from '@/components/ui/input'
import { Checkbox } from '@/components/ui/checkbox'
import Link from 'next/link'
import Logo from '@/components/core/Logo'

export default function Entrar() {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center space-y-6 p-24">
            <p className="mb-4 text-4xl">Entre na sua conta</p>
            <div className="flex w-1/3 flex-col space-y-4">
                <Input className="w-full" type="email" placeholder="Email" />
                <div className="flex flex-col space-y-1">
                    <Input type="password" placeholder="Senha" />
                    <div className="mx-1 flex justify-between text-sm">
                        <div className="flex items-center space-x-2">
                            <Checkbox />
                            <p>Lembrar de mim</p>
                        </div>
                        <Link
                            href="/autenticacao/esqueci_senha"
                            className="text-blue-500 underline"
                        >
                            Esqueci minha senha
                        </Link>
                    </div>
                </div>
            </div>
            <div className="grid grid-cols-2 gap-6 text-center">
                <div className="flex flex-col items-center">
                    <p className="mb-[0.1rem] text-xs">Não tem uma conta?</p>
                    <Link
                        className="w-full flex-grow rounded-md bg-primary p-3 text-white"
                        href="/autenticacao/cadastrar_se"
                    >
                        Criar uma conta
                    </Link>
                </div>
                <div className="flex flex-col items-center">
                    <p className="invisible mb-[0.1rem] text-xs">
                        Não tem uma conta?
                    </p>
                    <Link
                        className="w-full flex-grow rounded-md bg-primary p-3 text-white"
                        href="/autenticacao/entrar"
                    >
                        Entrar
                    </Link>
                </div>
            </div>
        </div>
    )
}
