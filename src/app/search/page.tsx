'use client'

import SearchBar from '@/components/core/SearchBar'
import { toast } from '@/components/ui/use-toast'
import {
    getSessionStorage,
    removeFromSessionStorage,
} from '@/services/session-storage/session-data'
import { Movie } from '@/types/movie'
import { useEffect, useState } from 'react'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import MovieCard from '@/components/core/MovieCard'
import MovieCardHeader from '@/components/core/MovieCard/MovieCardHeader'
import MovieCardContent from '@/components/core/MovieCard/MovieCardContent'
import axiosInstance from '@/services/axios/axios-instance'
import { Spinner } from '@/components/ui/spinner'
import Logo from '@/components/core/Logo'

export default function Search() {
    const [movies, setMovies] = useState<Movie[]>([])
    const [search, setSearch] = useState<string>('')
    const [gotSearch, setGotSearch] = useState<boolean>(false)

    const [searching, setSearching] = useState<boolean>(false)

    useEffect(() => {
        if (!gotSearch) {
            const initialSearch = getSessionStorage('search')
            if (initialSearch) {
                setSearch(initialSearch)
                removeFromSessionStorage('search')
            }
            setGotSearch(true)
        }
    }, [gotSearch])

    // all movies fetch, gets from database then from api
    const handleSearch = async () => {
        if (search.trim() !== '' && search.length >= 3) {
            setMovies([])
            setSearching(true)
            // garantees that the search is not empty and is more than 3 characters long
            axiosInstance
                .get(`/media/search/${search}`)
                .then((response) => {
                    setSearching(false)
                    setMovies(response.data)
                })
                .catch((error) => {
                    if (error.status === 404) {
                        toast({
                            variant: 'destructive',
                            title: 'Erro',
                            description: 'Nenhum filme encontrado',
                        })
                    } else {
                        toast({
                            variant: 'destructive',
                            title: 'Erro',
                            description: 'Sessão expirada',
                        })
                    }
                    setSearching(false)
                })
        } else {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Digite pelo menos 3 caracteres',
            })
        }
    }

    return (
        <div className="flex h-full w-full items-center justify-center">
            <div className="absolute left-0 top-0 flex w-full max-md:justify-center">
                <Logo className="ml-6 mt-6" />
            </div>
            <div className="mx-24 my-16 flex flex-col items-center justify-center space-y-24">
                <SearchBar
                    search={search}
                    setSearch={setSearch}
                    enterKey={handleSearch}
                    size="md"
                    className="mt-16 md:mt-0"
                />
                <div className="mt-20 flex h-full w-full items-center justify-center overflow-hidden">
                    {searching && (
                        <Spinner className="h-24 w-24 border-[7px] border-purple-600 border-r-transparent" />
                    )}
                </div>
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
                    {movies.map((movie) => (
                        <Dialog key={movie.id}>
                            <DialogTrigger>
                                <MovieCard
                                    movie={movie}
                                    className="text-md cursor-pointer"
                                />
                            </DialogTrigger>
                            <DialogContent>
                                <DialogHeader>
                                    <DialogTitle>
                                        <MovieCardHeader content={movie} />
                                    </DialogTitle>
                                </DialogHeader>
                                <DialogDescription>
                                    <MovieCardContent content={movie} />
                                </DialogDescription>
                            </DialogContent>
                        </Dialog>
                    ))}
                </div>
            </div>
        </div>
    )
}
