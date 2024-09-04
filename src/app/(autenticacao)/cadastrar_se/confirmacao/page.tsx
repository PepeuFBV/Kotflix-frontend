'use client'

import { Button } from '@/components/ui/button'
import { useRouter } from 'next/navigation'
import login from '@/services/auth/login'
import { toast } from '@/components/ui/use-toast'
import { Steps } from '@/components/ui/steps'
import { motion } from 'framer-motion'
import { useEffect, useState } from 'react'

export default function Confirmacao() {
    const router = useRouter()

    const [token, setToken] = useState<string>('')

    useEffect(() => {
        let token = sessionStorage.getItem('token')
        if (token) {
            setToken(token)
        } else {
            token = localStorage.getItem('signup-token')
            if (token) {
                setToken(token)
            }
        }
    }, [])

    const onClick = async () => {
        if (!token) {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Ocorreu um erro',
            })
            setTimeout(() => {
                router.push('/login')
            }, 1000)
        }
        try {
            toast({
                title: 'Sucesso',
                description: 'Indo ao seu dashboard...',
            })
            setTimeout(() => {
                sessionStorage.clear()
                sessionStorage.setItem('token', token)
                router.push('/dashboard')
            }, 1000)
        } catch (error) {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Erro na conexão com o servidor',
            })
            setTimeout(() => {
                router.push('/login')
            }, 1000)
        }
    }

    return (
        <div className="flex min-h-screen w-full flex-col items-center justify-center">
            <Steps current={3} size="small" className="absolute mb-[33rem]" />
            <div className="flex flex-col space-y-8">
                <div className="flex flex-col px-2 text-center md:px-0">
                    <h1 className="text-3xl md:text-4xl">
                        Tudo pronto! Agora é só aproveitar
                    </h1>
                    <h2 className="text-base md:text-lg">
                        Entre na sua conta e explore o catálogo
                    </h2>
                </div>
                <motion.div
                    className="flex w-full justify-center"
                    whileHover={{ scale: 1.09 }}
                    whileTap={{ scale: 1 }}
                >
                    <Button
                        variant="default"
                        size="lg"
                        className="w-1/2 cursor-pointer text-lg shadow-none transition-shadow duration-300 hover:shadow-xl hover:shadow-primary"
                        onClick={() => onClick()}
                    >
                        Entrar
                    </Button>
                </motion.div>
            </div>
        </div>
    )
}
