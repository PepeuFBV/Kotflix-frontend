'use client'

import { toast } from '@/components/ui/use-toast'
// import useGoogleCallback from '@/services/auth/google-callback-hook'
import { setAuthToken } from '@/services/axios/axios-instance'
import { setSessionStorage } from '@/services/session-storage/session-data'
import { useRouter, useSearchParams } from 'next/navigation'
import { useEffect } from 'react'

export default function Google() {
    const router = useRouter()
    const searchParams = useSearchParams()

    useEffect(() => {
        // extract token from url query
        const token = searchParams.get('token')

        if (token) {
            setSessionStorage('token', token)
            setAuthToken(token)
            router.push('/perfis')
        } else {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Erro no login com Google',
            })
        }
    }, [searchParams, router])

    return <div>Redirecionando...</div>
}
