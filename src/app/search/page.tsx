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

export default function Search() {
    const [movies, setMovies] = useState<Movie[]>([])
    const [search, setSearch] = useState<string>('')
    const [gotSearch, setGotSearch] = useState<boolean>(false)
    const [selectedMovie, setSelectedMovie] = useState<any>(null) // Estado para armazenar detalhes do filme selecionado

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
            // garantees that the search is not empty and is more than 3 characters long
            axiosInstance
                .get(`/media/search/${search}`)
                .then((response) => {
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
                            description: 'Erro ao buscar filmes',
                        })
                    }
                })
        } else {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Digite pelo menos 3 caracteres',
            })
        }
    }

    // movie click to see details
    const handleMovieClick = async (movieId: number) => {
        // const movieDetails = await fetchMovie(movieId)
        // if (movieDetails) {
        //     setSelectedMovie(movieDetails) // Armazena os detalhes do filme selecionado
        // }
    }

    return (
        <div className="mx-24 my-16 flex flex-col items-center justify-center space-y-24">
            <SearchBar
                search={search}
                setSearch={setSearch}
                enterKey={handleSearch}
                size="md"
            />
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-7">
                {movies.map((movie) => (
                    <Dialog
                        key={movie.id}
                        open={!!selectedMovie}
                        onOpenChange={() => setSelectedMovie(null)}
                    >
                        <DialogTrigger
                            onClick={() => handleMovieClick(movie.id)}
                        >
                            <MovieCard
                                movie={movie}
                                className="text-md cursor-pointer"
                            />
                        </DialogTrigger>
                        <DialogContent>
                            <DialogHeader>
                                <DialogTitle>
                                    <MovieCardHeader
                                        content={selectedMovie || movie}
                                    />
                                </DialogTitle>
                            </DialogHeader>
                            <DialogDescription>
                                {selectedMovie ? (
                                    <MovieCardContent content={selectedMovie} />
                                ) : (
                                    <MovieCardContent content={movie} />
                                )}
                            </DialogDescription>
                        </DialogContent>
                    </Dialog>
                ))}
            </div>
        </div>
    )
}
