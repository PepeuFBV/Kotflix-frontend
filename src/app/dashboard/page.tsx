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
import { Profile } from '@/types/profile'
import SearchBar from '@/components/core/SearchBar'
import axiosInstance, { setAuthToken } from '@/services/axios/axios-instance'
import MovieScrollGenre from '@/components/core/MovieScroll/MovieScrollGenre'
import axios from 'axios'

const NUMBER_OF_MOVIES = 30
const RANDOM_OFFSET = /* Math.floor(Math.random() * 1001)*/ 30

const GENRES = [
    'Comedy',
    'Short',
    'Action',
    'Adventure',
    'Crime',
    'Animation',
    'Family',
    'Drama',
    'War',
    'History',
    'Western',
    'Romance',
    'Horror',
    'Mystery',
    'Thriller',
    'Fantasy',
    'Sci-Fi',
    'Documentary',
    'Sport',
    'Music',
    'Musical',
    'Biography',
    'Film-Noir',
    'Adult',
    'News',
]

export default function Dashboard() {
    const router = useRouter()

    const [mainContent, setMainContent] = useState<Movie | Series>() // display movie
    const [topMovies, setTopMovies] = useState<Movie[]>([])
    const [recentlyAdded, setRecentlyAdded] = useState<Movie[]>([])
    const [recommended, setRecommended] = useState<Movie[]>([])

    const [currentProfile, setCurrentProfile] = useState<Profile>()

    useEffect(() => {
        // getting token (used in settings page) and setting movies in page load
        const token = getSessionStorage('token')
        if (!token) {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Sessão expirada',
            })
            setTimeout(() => {
                router.push('/entrar')
            }, 250)
        } else {
            setAuthToken(token)
        }

        getMainContent()
        getTopMovies()
        getRecentlyAdded()
        setProfile()
        getRecommended()
    }, [router])

    async function setProfile() {
        axiosInstance
            .get('profiles/logged', {})
            .then((response) => {
                setCurrentProfile(response.data)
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
                console.log(response.data)
                setTopMovies(response.data)
            })
            .catch((error) => {
                toast({
                    variant: 'destructive',
                    title: 'Erro',
                    description: 'Sessão expirada',
                })
                // router.push('/entrar') // re-add
            })
    }

    async function getRecentlyAdded() {
        axiosInstance
            .get(`movies/recentMovies/${NUMBER_OF_MOVIES}`, {})
            .then((response) => {
                setRecentlyAdded(response.data)
            })
            .catch((error) => {
                toast({
                    variant: 'destructive',
                    title: 'Erro',
                    description: 'Sessão expirada',
                })
                // router.push('/entrar') // re-add
            })
    }

    async function getRecommended() {
        const id = getSessionStorage('profile')
        if (id) {
            axios
                .post(
                    'http://127.0.0.1:8000/predict_movies',
                    {
                        user_id: String(id),
                        number_of_movies: NUMBER_OF_MOVIES,
                    },
                    {
                        headers: {
                            'Content-Type': 'application/json',
                        },
                    }
                )
                .then((response) => {
                    getModelsMovies(response.data)
                })
                .catch((error) => {
                    toast({
                        variant: 'destructive',
                        title: 'Erro',
                        description:
                            'Erro ao obter a recomendação de conteúdo (Python api)',
                    })
                })
        }
    }

    function getModelsMovies(ids: number[]) {
        const modelIds = ids
        axiosInstance
            .post('movies/modelIds', modelIds)
            .then((response) => {
                setRecommended(response.data)
            })
            .catch((error) => {
                toast({
                    variant: 'destructive',
                    title: 'Erro',
                    description:
                        'Erro ao obter a recomendação de conteúdo (Kotlin api)',
                })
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
                router.push('/entrar') // todo: re-add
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
            <div className="absolute right-5 top-7 z-10 md:right-20 lg:right-44">
                <SearchBar
                    className="w-48 lg:w-72"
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
                    <MovieScroll title="Recomendados" content={recommended} />
                    <MovieScroll
                        title="Recentemente adicionados"
                        content={recentlyAdded}
                    />
                    {GENRES.map((genre) => (
                        <MovieScrollGenre
                            key={genre}
                            title={genre}
                            genre={genre}
                            num={NUMBER_OF_MOVIES}
                            offset={RANDOM_OFFSET}
                        />
                    ))}
                </div>
            </div>
        </div>
    )
}
