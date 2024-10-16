'use client'

import {
    getSessionStorage,
    setSessionStorage,
    removeFromSessionStorage,
} from '@/services/session-storage/session-data'
import { useRouter } from 'next/navigation'
import MovieScroll from '@/components/core/MovieScroll'
import { Movie } from '@/types/movie'
import { useEffect, useState } from 'react'
import Showcase from '@/components/core/Showcase'
import Header from '@/components/core/Header'
import { toast } from '@/components/ui/use-toast'
import { Series } from '@/types/series'
import { Profile } from '@/types/profile'
import SearchBar from '@/components/core/SearchBar'
import axiosInstance from '@/services/axios/axios-instance'

const NUMBER_OF_MOVIES = 8

export default function Dashboard() {
    const router = useRouter()

    const [mainContent, setMainContent] = useState<Movie | Series>()
    const [currentProfile, setCurrentProfile] = useState<Profile>()
    const [movies, setMovies] = useState<Movie[]>([])

    let profile = getSessionStorage('profile-id')

    useEffect(() => {
        if (!profile && !currentProfile) {
            profile = getSessionStorage('profile-id') // will be an id
            removeFromSessionStorage('profile-id')
        }
        getMovies()
        getMainContent()
        getProfile(profile || null)
    }, [router])

    async function getProfile(profileId: string | null) {
        // todo: fix this
        if (!profileId) {
            return // todo: handle this
        }
        const id = profileId
        axiosInstance
            .get(`profile/${profileId}`, {})
            .then((response) => {
                //setCurrentProfile(response.data)
            })
            .catch((error) => {
                if (error.response.status === 401) {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description: 'Sessão expirada',
                    })
                }
                //router.push('/entrar') // todo: re-add
            })
    }

    async function getMovies() {
        axiosInstance
            .get(`movies/topMovies/${NUMBER_OF_MOVIES}`, {})
            .then((response) => {
                setMovies(response.data)
            })
            .catch((error) => {})
        // for now only receives movies
        const { movies }: { movies: Movie[] } = await fetchAllMovies()
        setMovies(movies)
    }

    function onClickSettings() {
        router.push('/settings')
    }

    async function getMainContent() {
        // for now only receives movies
        const { movie }: { movie: Movie } = await fetchMainContent()
        setMainContent(movie)
    }

    const [search, setSearch] = useState<string>('')

    function enterKey() {
        setSessionStorage('search', search)
        router.push('/search')
    }

    return (
        <div className="flex h-full w-full">
            <Header
                className="absolute z-10"
                onClickSettings={() => onClickSettings()}
                profile={currentProfile || ({} as Profile)} // todo: fix this
            />
            <div className="absolute right-44 top-7 z-10">
                <SearchBar
                    className="w-72"
                    setSearch={setSearch}
                    search={search}
                    enterKey={enterKey}
                    size="sm"
                />
            </div>
            <div className="mb-28 flex h-full w-full flex-col items-center justify-center">
                <div className="flex h-[34rem] w-full pb-28">
                    <Showcase content={mainContent} />
                </div>
                <div className="mt-16 flex h-full w-full flex-col space-y-32 pl-12">
                    <MovieScroll title="Em alta" content={movies} />
                    <MovieScroll title="Lançamentos" content={movies} />
                </div>
            </div>
        </div>
    )
}
