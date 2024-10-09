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
import fetchCurrentProfile from '@/services/fetch/fetch-current-profile'
import fetchAllMovies from '@/services/fetch/fetch-all-movies'
import SearchBar from '@/components/core/SearchBar'

export default function Dashboard() {
    const router = useRouter()

    const token = getSessionStorage('token')
    const profile = getSessionStorage('profile-id') // will be an id

    const [mainContent, setMainContent] = useState<Movie | Series>()
    const [currentProfile, setCurrentProfile] = useState<Profile>()
    const [movies, setMovies] = useState<Movie[]>([])

    useEffect(() => {
        // verify the user has all necessary data to access the dashboard
        if (!token || token === '') {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Ocorreu um erro',
            })
            setTimeout(() => {
                //router.push('/entrar') // todo: remove comment
            }, 1000)
        } else if (!profile || profile === '') {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Ocorreu um erro',
            })
            setTimeout(() => {
                //router.push('/perfis') // todo: remove comment
            }, 1000)
        }
    }, [token, profile, router])

    async function getProfile(profileId: string) {
        if (!token) return
        try {
            const { profile }: { profile: Profile } = await fetchCurrentProfile(
                token,
                profileId
            )
            return profile
        } catch (error) {
            console.error('Failed to fetch profile:', error) // todo: make a toast
        }
    }

    useEffect(() => {
        const fetchProfile = async () => {
            if (profile) {
                const fetchedProfile = await getProfile(profile)
                setCurrentProfile(fetchedProfile)
            }
        }
        fetchProfile()
    }, [profile, token])

    async function getMovies() {
        // for now only receives movies
        const { movies }: { movies: Movie[] } = await fetchAllMovies()
        setMovies(movies)
    }

    useEffect(() => {
        getMovies()
        getMainContent()
    }, [])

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
