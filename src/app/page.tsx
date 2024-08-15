'use client'

import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'

export default function Home() {
    const router = useRouter()

    return (
        <main className="flex min-h-screen w-full items-center space-x-4 p-24">
            <Link href="/autenticacao/cadastrar_se">
                <Button
                    variant="default"
                    className="rounded-md bg-slate-900 p-3"
                >
                    Cadastrar-se
                </Button>
            </Link>
            <Link href="autenticacao/entrar">
                <Button
                    className="rounded-md bg-slate-900 p-3"
                    variant="default"
                >
                    Entrar
                </Button>
            </Link>
        </main>
    )
}
