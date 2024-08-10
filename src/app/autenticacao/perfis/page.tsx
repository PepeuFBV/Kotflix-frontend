'use client'

import { Button } from '@/components/ui/button'
import { motion } from 'framer-motion'
import Image from 'next/image'
import Link from 'next/link'

type User = {
    id: number
    nome: string
    pic: string
}

const usersExample = [
    {
        id: 1,
        nome: 'Pedro',
        pic: '',
    },
    {
        id: 2,
        nome: 'Maria',
        pic: '',
    },
    {
        id: 3,
        nome: 'João',
        pic: '',
    },
    {
        id: 4,
        nome: 'Ana',
        pic: '',
    },
    {
        id: 5,
        nome: 'José',
        pic: '',
    },
]

export default function UsersPage() {
    const defaultAnimationDelay = 0.5 // starting delay for the first element

    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center">
            <div className="flex h-full w-full flex-wrap items-center justify-around px-24 pb-16 pt-32">
                {usersExample.map((user: User, index: number) => (
                    <Link
                        href={'/autenticacao/entrar'}
                        key={user.id}
                        className="py-4"
                    >
                        <motion.div
                            className="mx-4 flex flex-col items-center justify-center space-y-2"
                            whileHover={{ scale: 1.1 }}
                            transition={{ duration: 0.5 }}
                        >
                            {user.pic ? (
                                <motion.div
                                    className="h-full w-full"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{
                                        duration: 0.4,
                                    }}
                                >
                                    <Image
                                        src={user.pic}
                                        alt={user.nome}
                                        width={165}
                                        height={165}
                                        quality={100}
                                        loading="lazy"
                                        style={{ borderRadius: '50%' }}
                                    />
                                </motion.div>
                            ) : (
                                <motion.div
                                    className="h-full w-full"
                                    initial={{ opacity: 0 }}
                                    animate={{ opacity: 1 }}
                                    transition={{
                                        duration: 0.4,
                                    }}
                                >
                                    <Image
                                        src={'/default-user.png'}
                                        alt={user.nome}
                                        width={165}
                                        height={165}
                                        quality={100}
                                        loading="lazy"
                                        style={{ borderRadius: '12%' }}
                                    />
                                </motion.div>
                            )}
                            <motion.h1
                                className="text-2xl font-bold"
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{
                                    duration: 0.5,
                                    delay: defaultAnimationDelay + index * 0.1,
                                }}
                            >
                                {user.nome}
                            </motion.h1>
                        </motion.div>
                    </Link>
                ))}
            </div>
            <div className="p-3 pb-6 md:absolute md:bottom-0 md:right-0 md:pb-3 md:pr-12">
                <Link href={'/autenticacao/entrar'} className="">
                    <Button
                        variant="ghost"
                        className="flex items-center justify-center pl-0 pr-2 text-lg font-bold"
                    >
                        <Image
                            src={'/settings-icon.png'}
                            alt="Editar perfis"
                            width={50}
                            height={50}
                        />
                        Editar perfis
                    </Button>
                </Link>
            </div>
        </div>
    )
}
