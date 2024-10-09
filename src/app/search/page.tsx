'use client'

import SearchBar from '@/components/core/SearchBar'
import { toast } from '@/components/ui/use-toast'
import {
    getSessionStorage,
    removeFromSessionStorage,
} from '@/services/session-storage/session-data'
import { Movie } from '@/types/movie'
import { useRouter } from 'next/navigation'
import { useEffect } from 'react'
import { useState } from 'react'

export default function Search() {
    const router = useRouter()

    const [movies, setMovies] = useState<Movie[]>([])

    const [search, setSearch] = useState<string>('')
    const [gotSearch, setGotSearch] = useState<boolean>(false)

    const token = getSessionStorage('token')
    const profile = getSessionStorage('profile-id')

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
        if (gotSearch === false) {
            const initialSearch = getSessionStorage('search')
            console.log('initialSearch:', initialSearch)

            if (!initialSearch) {
                console.log('No search term found in session storage')
            } else {
                setSearch(initialSearch)
                removeFromSessionStorage('search')
                console.log(
                    'Search term found in session storage:',
                    initialSearch
                )
            }
            setGotSearch(true)
        }
    }, [])

    // for constant searching
    // useEffect(() => {
    //     // trigger for searching
    //     if (search !== '') {
    //
    //     }
    // }, [search])

    const handleSearch = async () => {
        if (search === '') {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Digite algo para pesquisar',
            })
            return
        }

        // router.push('/search-results')
    }

    return (
        <div className="mx-10 my-24 flex flex-col items-center justify-center space-y-2">
            <SearchBar
                search={search}
                setSearch={setSearch}
                enterKey={() => {}}
                size="md"
            />
            <div></div>
        </div>
    )
}
