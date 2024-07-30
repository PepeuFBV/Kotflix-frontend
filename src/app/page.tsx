import Link from 'next/link'

export default function Home() {
    return (
        <main className="flex min-h-screen w-full items-center space-x-4 bg-slate-500 p-24">
            <Link
                className="rounded-md bg-slate-900 p-3"
                href="/autenticacao/cadastrar_se"
            >
                Cadastrar-se
            </Link>
            <Link
                className="rounded-md bg-slate-900 p-3"
                href="/autenticacao/entrar"
            >
                Entrar
            </Link>
        </main>
    )
}
