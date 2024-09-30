'use client'

import { getSessionStorage } from '@/services/session-storage/session-data'
import { useRouter } from 'next/navigation'
import MovieScroll from '@/components/core/MovieScroll'
import { Movie } from '@/types/movie'
import { useEffect } from 'react'
import Showcase from '@/components/core/Showcase'
import Header from '@/components/core/Header'
import { toast } from '@/components/ui/use-toast'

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

const mainMovie = {
    id: 1,
    title: 'Test main movie',
    release_date: '2021-09-01',
    overview:
        'Lore ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum.',
}

const mainSeries = {
    id: 1,
    title: 'Test main series',
    release_date: '2021-09-01',
    seasons: 1,
    overview:
        'Lore ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum. Lore ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum. Lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum.',
}

export default function Dashboard() {
    const router = useRouter()

    const token = getSessionStorage('token')
    const account = getSessionStorage('account') // will be an id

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
        } else if (!account || account === '') {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Ocorreu um erro',
            })
            setTimeout(() => {
                router.push('/perfis')
            }, 1000)
        }
    }, [token, account])

    function onClickSettings() {
        router.push('/settings')
    }

    return (
        <div className="flex h-full w-full">
            <Header
                className="absolute z-10"
                onClickSettings={() => onClickSettings()}
            />
            <div className="mb-28 flex h-full w-full flex-col items-center justify-center">
                <div className="flex h-[34rem] w-full pb-28">
                    <Showcase content={mainSeries} />
                </div>
                <div className="mt-16 flex h-full w-full flex-col space-y-32 pl-12">
                    <MovieScroll title="Em alta" content={movies} />
                    <MovieScroll title="Lançamentos" content={movies} />
                </div>
            </div>
        </div>
    )
}
