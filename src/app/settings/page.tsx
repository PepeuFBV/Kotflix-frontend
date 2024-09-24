'use client'

import { useRouter } from 'next/router'
import Image from 'next/image'
import { Button } from '@/components/ui/button'

export default function Settings() {
    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center space-y-12 bg-black p-16 text-white">
            <div className="mb-10 flex w-full max-w-2xl items-center justify-center space-x-4">
                {' '}
                <Image
                    src="/default-user.png"
                    alt="Foto de perfil"
                    className="mr-12 h-40 w-40 rounded-md bg-gray-600" // Aumentando o tamanho da imagem
                    width={200}
                    height={200}
                    quality={100}
                    loading="lazy"
                />
                <h1 className="text-4xl">Nome do Perfil</h1>{' '}
            </div>
            <div className="w-full max-w-md text-left">
                <p className="mb-2 text-2xl">Configurações de idade:</p>
                <select className="w-full rounded-md bg-[#343434] p-2 text-lg text-white">
                    <option value="nao-infantil">Perfil não-infantil</option>
                    <option value="infantil">Perfil infantil</option>
                </select>
            </div>
            <div className="w-full max-w-md text-left">
                <p className="mb-2 text-2xl">Forma de pagamento atual:</p>
                <div className="rounded-md bg-[#343434] p-4 text-white">
                    <div className="w-full">
                        <select className="w-full rounded-md border-none bg-[#343434] p-2 text-lg text-white">
                            <option value="Cartão">Cartão</option>
                            <option value="Boleto">Boleto</option>
                        </select>
                    </div>
                </div>
                <div className="mt-4 flex items-center justify-between">
                    <button className="rounded-md bg-red-600 px-3 py-1 text-white">
                        Cancelar
                    </button>
                    <span className="text-sm">Próxima cobrança: 12/03</span>
                    <button className="flex items-center bg-transparent text-white">
                        <span className="mr-2">Alterar</span>
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-5 w-5"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                            strokeWidth="2"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                d="M12 8v4l3 3m9 0a9 9 0 11-18 0 9 9 0 0118 0z"
                            />
                        </svg>
                    </button>
                </div>
            </div>
            <div className="w-full max-w-md text-left">
                <p className="mb-2 text-2xl">Configurações de senha:</p>
                <button className="w-full rounded-md bg-[#343434] p-2 text-center text-lg text-white">
                    Mudar minha senha
                </button>
            </div>
            <div className="w-full max-w-md text-left">
                <p className="mb-2 text-2xl">Mudar perfis:</p>
                <div className="space-y-4">
                    {['Perfil 1', 'Perfil 2', 'Perfil 3', 'Perfil 4'].map(
                        (perfil, index) => (
                            <div
                                key={index}
                                className="flex items-center justify-between rounded-md bg-[#343434] p-2"
                            >
                                <span className="text-lg text-white">
                                    {perfil}
                                </span>
                                <select className="ml-2 rounded-md bg-[#343434] p-2 text-lg text-white">
                                    <option value="infantil">Infantil</option>
                                    <option value="nao-infantil">
                                        Não-infantil
                                    </option>
                                </select>
                                <button className="ml-2 p-2 text-white">
                                    <svg
                                        xmlns="http://www.w3.org/2000/svg"
                                        className="h-5 w-5"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                        stroke="currentColor"
                                    >
                                        <path
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                            strokeWidth={2}
                                            d="M6 18L18 6M6 6l12 12"
                                        />
                                    </svg>
                                </button>
                            </div>
                        )
                    )}
                    <div className="flex justify-end">
                        <button className="rounded-md bg-gray-600 px-4 py-2 text-white">
                            Criar novo
                        </button>
                    </div>
                </div>
            </div>
        </div>
    )
}
