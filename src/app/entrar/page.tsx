import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import Link from "next/link";
import Logo from "@/components/Logo";

export default function Entrar() {
	return (
		<div className="w-full flex flex-col min-h-screen items-center justify-center gap-10 p-24">
			<Logo className="absolute top-0 left-0 pt-8 pl-8" />
			<p className="text-4xl">Entre na sua conta</p>
			<div className="flex flex-col space-y-4 w-1/3">
				<Input className="w-full" type="email" placeholder="Email" />
				<div className="flex flex-col space-y-1">
					<Input type="password" placeholder="Senha" />
					<div className="flex text-sm justify-between mx-1">
						<div className="flex space-x-2 items-center">
							<Checkbox />
							<p>Lembrar de mim</p>
						</div>
						<Link href="/esqueci_senha" className="text-blue-500 underline">Esqueci minha senha</Link>
					</div>
				</div>
			</div>
			<div className="grid grid-cols-2 gap-6">
				<div>
					<p className="absolute flex justify-self-center text-xs">Não tem uma conta?</p>
					<Link className="w-full h-full bg-primary text-white p-3 rounded-md" href="/cadastrar_se">
						Criar uma conta
					</Link>
				</div>
				<Link className="w-full h-full bg-primary text-white p-3 rounded-md" href="/entrar">
					Entrar
				</Link>
			</div>
		</div>
	);
};
