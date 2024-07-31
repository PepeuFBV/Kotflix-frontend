import Link from 'next/link'
import {
    InputOTP,
    InputOTPGroup,
    InputOTPSeparator,
    InputOTPSlot,
} from '@/components/ui/input-otp'

// TODO: adicionar uma área visual que confirme o código antes de liberar o botão de atualizar senha

export default function Codigo() {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center space-y-6 p-24">
            <div className="flex flex-col text-center">
                <p className="text-4xl">Recuperar Senha</p>
                <p className="text-4l">
                    Insira o código enviado para o seu email
                </p>
            </div>
            <InputOTP className="w-full" maxLength={6}>
                <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSeparator />
                    {/* por que borda da esquerda não aparece? */}
                    <InputOTPSlot index={3} className="border-l" />{' '}
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                </InputOTPGroup>
            </InputOTP>
            <div className="flex flex-col items-center">
                <Link
                    className="w-full flex-grow rounded-md bg-violet-500 p-3 text-white"
                    href="/autenticacao/esqueci_senha/atualizar_senha"
                >
                    Atualizar senha
                </Link>
            </div>
        </div>
    )
}
