'use client'

import SearchBar from '@/components/core/SearchBar'
import { toast } from '@/components/ui/use-toast'
import {
    getSessionStorage,
    removeFromSessionStorage,
} from '@/services/session-storage/session-data'
import { Movie } from '@/types/movie'
import { useRouter } from 'next/navigation'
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

export default function Search() {
    const router = useRouter()

    const [movies, setMovies] = useState<Movie[]>([])
    const [search, setSearch] = useState<string>('')
    const [gotSearch, setGotSearch] = useState<boolean>(false)
    const [selectedMovie, setSelectedMovie] = useState<any>(null) // Estado para armazenar detalhes do filme selecionado

    const token = getSessionStorage('token')
    const profile = getSessionStorage('profile-id')

    useEffect(() => {
        if (!token || token === '') {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Ocorreu um erro ao entrar na conta',
            })
        } else if (!profile || profile === '') {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Ocorreu um erro ao entrar no perfil',
            })
        }
    }, [token, profile, router])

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

    const fetchMovieData = async (searchQuery: string) => {
        try {
            const key = process.env.API_KEY
            const response = await fetch(
                `https://api.themoviedb.org/3/search/movie?api_key=${key}&query=${searchQuery}&language=pt-BR`
            )

            if (!response.ok) {
                throw new Error(
                    'Erro ao buscar dados dos filmes. Verifique a conexão ou a API.'
                )
            }

            const data = await response.json()

            if (data && data.results && data.results.length > 0) {
                const movieData = data.results.map((movie: any) => ({
                    id: movie.id,
                    title: movie.title,
                    poster: movie.poster_path
                        ? `https://image.tmdb.org/t/p/w500${movie.poster_path}`
                        : null,
                    overview: movie.overview,
                    score: movie.vote_average,
                    releaseDate: movie.release_date
                        ? movie.release_date.split('-')[0]
                        : 'Data desconhecida',
                    adult: movie.adult,
                }))
                setMovies(movieData)
            } else {
                console.log('Nenhum filme encontrado')
                setMovies([])
            }
        } catch (error) {
            console.error('Erro ao buscar dados dos filmes:', error)
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Erro ao buscar os filmes',
            })
        }
    }

    // Função para buscar detalhes do filme
    const fetchMovieDetails = async (movieId: number) => {
        try {
            const key = process.env.API_KEY
            const response = await fetch(
                `https://api.themoviedb.org/3/movie/${movieId}?api_key=${key}&language=pt-BR`
            )
            if (!response.ok) {
                throw new Error('Erro ao buscar detalhes do filme.')
            }

            const movieData = await response.json()

            return {
                id: movieData.id,
                // title: movieData.title,
                poster: movieData.poster_path
                    ? `https://image.tmdb.org/t/p/w500${movieData.poster_path}`
                    : null,
                overview: movieData.overview,
                //score: movieData.vote_average,
                //releaseDate: movieData.release_date ? movieData.release_date.split('-')[0] : 'Data desconhecida',
                //adult: movieData.adult,
            }
        } catch (error) {
            console.error('Erro ao buscar detalhes do filme:', error)
            return null
        }
    }

    const handleSearch = async () => {
        if (search.trim() !== '') {
            await fetchMovieData(search)
        }
    }

    const handleMovieClick = async (movieId: number) => {
        const movieDetails = await fetchMovieDetails(movieId)
        if (movieDetails) {
            setSelectedMovie(movieDetails) // Armazena os detalhes do filme selecionado
        }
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
