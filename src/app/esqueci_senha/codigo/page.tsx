import { Input } from "@/components/ui/input";
import { Checkbox } from "@radix-ui/react-checkbox";
import Link from 'next/link'


export default function Codigo() {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center space-y-6 p-24">
            <p className=" text-4xl">Recuperar Senha</p>
            <p className=" text-4l">insira o código enviado para o seu email</p>
            <div className="flex w-1/3 flex-col space-y-4">
                <Input className="w-full" type="email" placeholder="CODIGO" />

            </div>
            <div className="flex flex-col items-center">
                <Link
                    className="w-full flex-grow rounded-md bg-violet-500 p-3 text-white"
                    href="/esqueci_senha/atualizar_senha"
                >
                    Atualizar senha
                </Link>
            </div>
        </div>
    )
}