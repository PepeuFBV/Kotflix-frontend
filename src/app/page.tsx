'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import Image from 'next/image'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { setSessionStorage } from '@/services/session-storage/session-data'
import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'

export default function Home() {
    const router = useRouter()

    const [email, setEmail] = useState<string>('')

    const handleSignup = () => {
        setSessionStorage('signup', email)
        router.push('/cadastrar_se')
    }

    // event handler for enter key
    const handleEnter = (e: KeyboardEvent) => {
        if (e.key === 'Enter') {
            handleSignup()
        }
    }

    useEffect(() => {
        window.addEventListener('keydown', handleEnter)
        return () => {
            window.removeEventListener('keydown', handleEnter)
        }
    }, [email])

    return (
        <div className="flex h-full w-full flex-col items-center justify-center space-y-56">
            <div className="absolute top-8 md:right-12">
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
                <div className="absolute -z-20 hidden h-full w-full overflow-hidden md:flex">
                    <Image
                        src="/entrypage.png"
                        alt="Background image"
                        width={5744 / 2}
                        height={3540 / 2}
                        className="h-full w-full object-cover"
                        quality={100}
                        loading="lazy"
                    />
                </div>
                <div className="absolute inset-0 -z-10 hidden bg-gradient-to-b from-black/10 to-black md:flex"></div>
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
                        <motion.h1
                            className="text-4xl"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5 }}
                        >
                            Filmes e séries sob demanda
                        </motion.h1>
                        <div className="flex w-full justify-center text-xl">
                            <motion.h2
                                initial={{ opacity: 0, x: 100 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 1, duration: 1 }}
                                className=""
                            >
                                Assine agora,
                            </motion.h2>
                            <motion.h2
                                initial={{ opacity: 0, x: -100 }}
                                animate={{ opacity: 1, x: 0 }}
                                transition={{ delay: 1.4, duration: 1 }}
                            >
                                &nbsp;sem compromiso
                            </motion.h2>
                        </div>
                    </div>
                    <div className="flex h-full w-full items-center justify-center">
                        <div className="flex h-full w-[76%] flex-col items-center justify-center space-y-2 md:w-[47%]">
                            <div className="flex h-full w-full flex-col justify-center space-x-0 space-y-6 md:flex-row md:space-x-4 md:space-y-0">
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
                                        className="flex h-full w-full justify-center"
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
            <div className="flex h-full w-full flex-col items-center justify-center gap-6 px-6 pt-16 md:grid md:grid-cols-2 md:gap-0 md:space-x-28 md:px-40">
                <div className="order-2 flex flex-col items-center space-y-1 text-center md:order-1 md:col-span-1 md:space-y-2">
                    <h2 className="text-2xl md:text-4xl">
                        Aproveite sem limites
                    </h2>
                    <h3 className="text-wrap text-lg md:text-2xl">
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
                    className="order-1 md:col-span-1"
                />
                <div className="absolute shadow-[0_35px_60px_-15px_rgba(35,35,35,20)]"></div>
            </div>
            <div className="flex h-full w-full items-center justify-center space-x-28 pb-60 pt-12">
                <div className="flex flex-col items-center space-y-1 text-center md:space-y-2">
                    <h2 className="text-2xl md:text-4xl">
                        Filmes e séries personalizados para você
                    </h2>
                    <div className="flex flex-col items-center justify-center px-6 text-lg md:text-2xl">
                        <h3 className="text-wrap text-center">
                            Explore um sistema de recomendação refinado
                            especialistas em Inteligência Artifícial
                        </h3>
                        <p className="hidden md:flex">
                            Descubra os seus favoritos filmes e series
                        </p>
                    </div>
                </div>
            </div>
        </div>
    )
}
