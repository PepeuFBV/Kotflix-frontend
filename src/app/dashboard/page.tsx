'use client'

import { getSessionStorage } from '@/services/session-storage/session-data'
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

const movies: Movie[] = [
    {
        id: 1,
        title: 'Movie 1',
        release_date: '2021-09-01',
        overview:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
        id: 2,
        title: 'Movie 2',
        release_date: '2021-09-02',
        overview:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
        id: 3,
        title: 'Movie 3',
        overview:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
        id: 4,
        title: 'Movie 4',
        overview:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
        id: 5,
        title: 'Movie 5',
        release_date: '2021-09-05',
        overview:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
        id: 6,
        title: 'Movie 6',
        release_date: '2021-09-06',
        overview:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
        id: 7,
        title: 'Movie 7',
        release_date: '2021-09-07',
        overview:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
        id: 8,
        title: 'Movie 8',
        release_date: '2021-09-08',
        overview:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
        id: 9,
        title: 'Movie 9',
        overview:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
        id: 10,
        title: 'Movie 10',
        release_date: '2021-09-10',
        overview:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
        id: 11,
        title: 'Movie 11',
        release_date: '2021-09-11',
        overview:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
        id: 12,
        title: 'Movie 12',
        release_date: '2021-09-12',
        overview:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
    {
        id: 13,
        title: 'Movie 13',
        overview:
            'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.',
    },
]

export default function Dashboard() {
    const router = useRouter()

    const token = getSessionStorage('token')
    const profile = getSessionStorage('profile-id') // will be an id

    const [mainContent, setMainContent] = useState<Movie | Series>()
    const [currentProfile, setCurrentProfile] = useState<Profile>()

    useEffect(() => {
        // verify the user has all necessary data to access the dashboard
        if (!token || token === '') {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Ocorreu um erro',
            })
            setTimeout(() => {
                router.push('/entrar')
            }, 1000)
        } else if (!profile || profile === '') {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Ocorreu um erro',
            })
            setTimeout(() => {
                router.push('/perfis')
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
            console.error('Failed to fetch profile:', error)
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

    function onClickSettings() {
        router.push('/settings')
    }

    async function getMainContent() {
        // for now only receives movies
        const { movie }: { movie: Movie } = await fetchMainContent()
        setMainContent(movie)
    }

    useEffect(() => {
        getMainContent()
    }, [])

    return (
        <div className="flex h-full w-full">
            <Header
                className="absolute z-10"
                onClickSettings={() => onClickSettings()}
                profile={currentProfile || ({} as Profile)} // todo: fix this
            />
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
