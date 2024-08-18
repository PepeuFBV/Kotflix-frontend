'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'

export default function Home() {
    const router = useRouter()
    return (
        <div
            className="relative flex min-h-screen w-full flex-col items-center justify-center bg-cover bg-center"
            style={{backgroundImage:'linear-gradient(to bottom, rgba(0, 0, 0, 0.1), rgba(0, 0, 0, 1)), url(./entrypage.png)'}}>

            <div className="relative z-10 w-full">
                <div className="absolute top-4 right-4">
                    <Link href="autenticacao/entrar">
                        <div className="flex flex-col items-end">
                            <p className="text-xxs lg:text-xs text-white rounded-md mb-1">
                                Já tem uma conta?
                            </p>
                            <button className="px-8 py-0.5 bg-purple-500 text-white rounded-md">
                                Entrar
                            </button>
                        </div>
                    </Link>
                </div>
                <div className="text-center mt-60">
                    <img
                        src="/Kotflix-logo 2.png"
                        alt="logo"
                        className="mx-auto"
                    />
                    <p className="mt-4 text-lg lg:text-2xl text-white">Filmes e séries sob demanda</p>
                    <p className="mt-0.2 text-sm lg:text-lg text-white">Assine agora, sem compromisso</p>
                </div>
                <div className="mt-8 flex flex-col items-center space-y-2">
                    <div className="flex items-center space-x-4">
                        <input
                            type="email"
                            placeholder="Email"
                            className="px-40 py-2 rounded-md border-none"
                        />
                        <Link href="/autenticacao/cadastrar_se">
                            <button className="px-4 py-2 bg-purple-500 text-white rounded-md">
                                Cadastrar-se
                            </button>
                        </Link>
                    </div>
                    <p className="text-xs lg:text-sm text-white mt-2">1° mês grátis</p>
                </div>
                <div className="flex flex-col mt-10 space-y-0 w-full max-w-26xl px-6">
                    <div className="flex flex-row justify-start w-full">
                        <img
                            src="/Area 1.png"
                            alt="Imagem do serviço"
                            className="rounded-md w-full lg:w-14/2"
                        />
                    </div>
                    <div className="flex flex-row justify-end w-full mt-0">
                        <img
                            src="/Area 2.png"
                            alt="Imagem do serviço 2"
                            className="rounded-md w-full lg:w-8/2"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
}
