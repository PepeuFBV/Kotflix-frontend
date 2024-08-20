'use client'

import { getSessionStorage } from '@/services/session-storage/session-data'
import { useRouter } from 'next/navigation'
import { useEffect, useState } from 'react'

export default function Dashboard() {
    const router = useRouter()

    const token = getSessionStorage('token')

    if (!token || token === '') {
        // TODO: send token to backend to check if it's valid
        router.push('/entrar')
    } else {
        return (
            <div className="flex h-full w-full flex-col items-center justify-center space-y-1">
                <h1>Dashboard</h1>
                <h2>Token do usuário: {token}</h2>
            </div>
        )
    }
}
