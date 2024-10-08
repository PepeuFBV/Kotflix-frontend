'use client'

import SearchBar from '@/components/core/SearchBar'
import { toast } from '@/components/ui/use-toast'
import {
    getSessionStorage,
    setSessionStorage,
    removeFromSessionStorage,
} from '@/services/session-storage/session-data'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useState } from 'react'

export default function Search() {
    const router = useRouter()

    const [search, setSearch] = useState<string>('')

    const token = getSessionStorage('token')
    const profile = getSessionStorage('profile-id')
    const initialSearch = getSessionStorage('search')

    useEffect(() => {
        if (!token || token === '') {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Ocorreu um erro ao entrar na conta',
            })
            // setTimeout(() => {
            //     router.push('/entrar')
            // }, 1000)
        } else if (!profile || profile === '') {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Ocorreu um erro ao entrar no perfil',
            })
            // setTimeout(() => {
            //     router.push('/perfis')
            // }, 1000)
        }
    }, [token, profile, router])

    useEffect(() => {
        if (!initialSearch) {
            console.log('No search term found in session storage')
            return
        }
        setSearch(initialSearch || '')
        removeFromSessionStorage('search')
    }, [initialSearch])

    return (
        <div className="flex justify-center">
            <SearchBar initialSearch={initialSearch || ''} />
        </div>
    )
}
