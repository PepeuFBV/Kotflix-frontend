'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { setSessionStorage } from '@/services/session-storage/session-data'
import { useState } from 'react'
import { motion } from 'framer-motion'

export default function Home() {
    const router = useRouter()

    const [email, setEmail] = useState<string>('')

    const handleSignup = () => {
        setSessionStorage('signup', email)
        router.push('/cadastrar_se')
    }

    return (
        <div className="flex h-full w-full flex-col items-center justify-center space-y-56">
            <div className="absolute right-12 top-8">
                <div className="flex flex-col items-end">
                    <p className="text-xxs mb-1 rounded-md text-white lg:text-xs">
                        Já tem uma conta?
                    </p>
                    <Link href="/entrar" className="h-full w-full">
                        <motion.div
                            initial={{ scale: 1 }}
                            whileHover={{ scale: 1.05 }}
                        >
                            <Button
                                variant="secondary"
                                color="white"
                                className="h-full w-full"
                            >
                                Entrar
                            </Button>
                        </motion.div>
                    </Link>
                </div>
            </div>
            <div className="flex h-full w-full flex-col items-center justify-center space-y-3">
                <Image
                    src="/entrypage.png"
                    alt="Kotflix logo"
                    width={5744 / 2}
                    height={3540 / 2}
                    className="absolute -z-20 h-full w-full"
                    quality={100}
                    loading="eager"
                />
                <div className="absolute inset-0 -z-10 bg-gradient-to-b from-black/10 to-black"></div>
                <Image
                    src="/logo.png"
                    alt="Kotflix logo"
                    width={275}
                    height={40}
                    quality={100}
                    loading="eager"
                />
                <div className="h-full w-full space-y-10">
                    <div className="text-center">
                        <h1 className="text-4xl">
                            Filmes e séries sob demanda
                        </h1>
                        <h2 className="text-xl">
                            Assine agora, sem compromisso
                        </h2>
                    </div>
                    <div className="flex h-full w-full items-center justify-center">
                        <div className="flex h-full w-[47%] flex-col items-center justify-center space-y-2">
                            <div className="flex h-full w-full justify-center space-x-4">
                                <Input
                                    placeholder="Digite seu e-mail"
                                    className="grow"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <div
                                    className="flex flex-col items-center"
                                    onClick={() => handleSignup()}
                                >
                                    <motion.div
                                        className="h-full w-full"
                                        initial={{ scale: 0.98 }}
                                        whileHover={{ scale: 1.03 }}
                                    >
                                        <Button variant="default">
                                            Cadastrar-se
                                        </Button>
                                    </motion.div>
                                    <p className="cursor-pointer rounded-b-lg bg-[#35006B] px-3 py-1 text-xs text-white lg:text-sm">
                                        1° mês grátis
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className="grid h-full w-full grid-cols-2 items-center justify-center space-x-28 px-40 pt-16">
                <div className="col-span-1 flex flex-col items-center space-y-2 text-center">
                    <h2 className="text-4xl">Aproveite sem limites</h2>
                    <h3 className="text-wrap text-2xl">
                        Desfrute de um catálogo de mais de 17 mil filmes e
                        séries
                    </h3>
                </div>
                <Image
                    src="/tv.png"
                    alt="Imagem da tela inicial"
                    width={400}
                    height={200}
                    quality={100}
                    loading="lazy"
                    className="col-span-1"
                />
                <div className="absolute shadow-[0_35px_60px_-15px_rgba(35,35,35,20)]"></div>
            </div>
            <div className="flex h-full w-full items-center justify-center space-x-28 pb-60 pt-12">
                <div className="flex flex-col items-center space-y-2 text-center">
                    <h2 className="text-4xl">
                        Filmes e séries personalizados para você
                    </h2>
                    <div className="flex flex-col items-center justify-center">
                        <h3 className="text-wrap text-center text-2xl">
                            Explore um sistema de recomendação refinado
                            especialistas em Inteligência Artifícial
                        </h3>
                        <p className="text-2xl">
                            Descubra os seus favoritos filmes e series
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
