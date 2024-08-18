'use client'

import { getLocalStorage } from '@/services/local-storage/local-data'
import { useRouter } from 'next/navigation'

export default function Dashboard() {
    const router = useRouter()

    if (!getLocalStorage('token')) {
        router.push('/entrar')
    } else {
        return (
            <div className="flex h-full w-full items-center justify-center">
                <h1>Dashboard</h1>
                <p>Bem vindo, </p>
            </div>
        )
    }
}
