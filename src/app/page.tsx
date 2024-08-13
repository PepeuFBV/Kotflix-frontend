'use client'

import Link from 'next/link'
import setCookie from '@/services/cookies/test'
import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'

export default function Home() {
    const router = useRouter()

    function goToLogin() {
        setCookie('name', 'tes')
        router.push('/autenticacao/entrar')
    }

    return (
        <main className="flex min-h-screen w-full items-center space-x-4 p-24">
            <Link
                className="rounded-md bg-slate-900 p-3"
                href="/autenticacao/cadastrar_se"
            >
                Cadastrar-se
            </Link>
            <Button
                className="rounded-md bg-slate-900 p-3"
                onClick={goToLogin}
                variant="default"
            >
                Entrar
            </Button>
        </main>
    )
}
