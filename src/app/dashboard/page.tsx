'use client'

import {
    getSessionStorage,
    setSessionStorage,
} from '@/services/session-storage/session-data'
import { useRouter } from 'next/navigation'
import MovieScroll from '@/components/core/MovieScroll'
import { Movie } from '@/types/movie'
import { useEffect, useState } from 'react'
import Showcase from '@/components/core/Showcase'
import Header from '@/components/core/Header'
import { toast } from '@/components/ui/use-toast'
import { Series } from '@/types/series'
import fetchMainContent from '@/services/fetch/fetch-main-content'
import { Profile } from '@/types/profile'
import fetchAllMovies from '@/services/fetch/fetch-all-movies'
import SearchBar from '@/components/core/SearchBar'
import axiosInstance from '@/services/axios/axios-instance'

export default function Dashboard() {
    const router = useRouter()

    const profile = getSessionStorage('profile-id') // will be an id

    const [mainContent, setMainContent] = useState<Movie | Series>()
    const [currentProfile, setCurrentProfile] = useState<Profile>()
    const [movies, setMovies] = useState<Movie[]>([])

    useEffect(() => {
        getMovies()
        getMainContent()
        getProfile(profile || null)
    }, [router])

    useEffect(() => {
        // after getting the profile, verify the user has all necessary data to access the dashboard
        if (!profile || profile === '') {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Ocorreu um erro',
            })
            setTimeout(() => {
                //router.push('/perfis') // todo: remove comment
            }, 250)
        }
    }, [profile])

    async function getProfile(profileId: string | null) {
        if (!profileId) {
            return
        }
        const id = profileId
        axiosInstance
            .get(`/profile/${profileId}`, {})
            .then((response) => {
                console.log(response.data)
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
                //router.push('/entrar')
            })
    }

    async function getMovies() {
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
