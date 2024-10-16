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
import axiosInstance, { setAuthToken } from '@/services/axios/axios-instance'

const NUMBER_OF_MOVIES = 8

export default function Dashboard() {
    const router = useRouter()

    const [mainContent, setMainContent] = useState<Movie | Series>() // display movie
    const [topMovies, setTopMovies] = useState<Movie[]>([])

    const [currentProfile, setCurrentProfile] = useState<Profile>()

    let profile = getSessionStorage('profile-id')

    useEffect(() => {
        if (!profile && !currentProfile) {
            profile = getSessionStorage('profile-id') // will be an id
            removeFromSessionStorage('profile-id')
        } else {
            //router.push('/entrar') // todo: re-add
        }

        const token = getSessionStorage('token')
        if (!token) {
            //router.push('/entrar') // todo: re-add
        } else {
            setAuthToken(token)
        }

        //getTopMovies()
        getMainContent()
        setProfile(profile || null)
    }, [router])

    async function setProfile(profileId: string | null) {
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

    async function getTopMovies() {
        axiosInstance
            .get(`movies/topMovies/${NUMBER_OF_MOVIES}`, {})
            .then((response) => {
                setTopMovies(response.data)
            })
            .catch((error) => {
                toast({
                    variant: 'destructive',
                    title: 'Erro',
                    description: 'Sessão expirada',
                })
                //router.push('/entrar') // todo: re-add
            })
    }

    function onClickSettings() {
        router.push('/settings')
    }

    // gets display movie
    async function getMainContent() {
        axiosInstance
            .get('movies/random', {})
            .then((response) => {
                setMainContent(response.data)
            })
            .catch((error) => {
                toast({
                    variant: 'destructive',
                    title: 'Erro',
                    description: 'Sessão expirada',
                })
                //router.push('/entrar') // todo: re-add
            })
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
                    <MovieScroll title="Em alta" content={topMovies} />
                </div>
            </div>
        </div>
    )
}
