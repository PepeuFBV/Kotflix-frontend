import Link from 'next/link';

export default function Home() {
	return (
		<main className="flex min-h-screen items-center w-full space-x-4 p-24">
			<Link className="bg-slate-900 p-3 rounded-md" href="/cadastrar_se">Cadastrar-se</Link>
			<Link className="bg-slate-900 p-3 rounded-md" href="/entrar">Entrar</Link>
		</main>
	);
}
