'use client'

import { getSessionStorage } from '@/services/session-storage/session-data'
import { useRouter } from 'next/navigation'

export default function Dashboard() {
    const router = useRouter()

    if (!getSessionStorage('token')) {
        // TODO: send token to backend to check if it's valid
        router.push('/entrar')
    } else {
        return (
            <div className="flex h-full w-full flex-col items-center justify-center space-y-1">
                <h1>Dashboard</h1>
                <h2>token</h2>
            </div>
        )
    }
}
