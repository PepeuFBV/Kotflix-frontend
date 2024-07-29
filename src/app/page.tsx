import Link from 'next/link';

export default function Home() {
    return (
        <main className="flex min-h-screen items-center w-full space-x-4 p-24">
            <button className="bg-slate-900 p-3 rounded-md">
                <Link href="/cadastrar_se">Cadastrar-se</Link>
            </button>
            <button className="bg-slate-900 p-3 rounded-md">
                <Link href="/entrar">Entrar</Link>
            </button>
        </main>
    );
}
