'use client'

import { getSessionStorage } from '@/services/session-storage/session-data'
import { useRouter } from 'next/navigation'
import MovieScroll from '@/components/core/MovieScroll'
import { Movie } from '@/types/movie'
import { useEffect } from 'react'
import MainMovie from '@/components/core/MainMovie'

const movies: Movie[] = [
    {
        id: 1,
        title: 'Movie 1',
        poster_path: 'https://via.placeholder.com/300',
        release_date: '2021-09-01',
    },
    {
        id: 2,
        title: 'Movie 2',
        poster_path: 'https://via.placeholder.com/300',
        release_date: '2021-09-02',
    },
    {
        id: 3,
        title: 'Movie 3',
        poster_path: 'https://via.placeholder.com/300',
        release_date: '2021-09-03',
    },
    {
        id: 4,
        title: 'Movie 4',
        poster_path: 'https://via.placeholder.com/300',
        release_date: '2021-09-04',
    },
    {
        id: 5,
        title: 'Movie 5',
        poster_path: 'https://via.placeholder.com/300',
        release_date: '2021-09-05',
    },
    {
        id: 6,
        title: 'Movie 6',
        poster_path: 'https://via.placeholder.com/300',
        release_date: '2021-09-06',
    },
    {
        id: 7,
        title: 'Movie 7',
        poster_path: 'https://via.placeholder.com/300',
        release_date: '2021-09-07',
    },
    {
        id: 8,
        title: 'Movie 8',
        poster_path: 'https://via.placeholder.com/300',
        release_date: '2021-09-08',
    },
    {
        id: 9,
        title: 'Movie 9',
        poster_path: 'https://via.placeholder.com/300',
        release_date: '2021-09-09',
    },
    {
        id: 10,
        title: 'Movie 10',
        poster_path: 'https://via.placeholder.com/300',
        release_date: '2021-09-10',
    },
    {
        id: 11,
        title: 'Movie 11',
        poster_path: 'https://via.placeholder.com/300',
        release_date: '2021-09-11',
    },
    {
        id: 12,
        title: 'Movie 12',
        poster_path: 'https://via.placeholder.com/300',
        release_date: '2021-09-12',
    },
    {
        id: 13,
        title: 'Movie 13',
        poster_path: 'https://via.placeholder.com/300',
        release_date: '2021-09-13',
    },
]

const mainMovie = {
    id: 1,
    title: 'Test main movie',
    poster_path: 'https://via.placeholder.com/300',
    release_date: '2021-09-01',
}

const mainSeries = {
    id: 1,
    title: 'Test main series',
    poster_path: 'https://via.placeholder.com/300',
    first_air_date: '2021-09-01',
    seasons: 1,
}

export default function Dashboard() {
    const router = useRouter()

    const token = getSessionStorage('token')

    useEffect(() => {
        if (!token || token === '') {
            router.push('/entrar')
        }
    }, [token])

    return (
        <div className="mb-28 flex h-full w-full flex-col items-center justify-center">
            <div className="flex h-[30rem] w-full pb-28">
                <MainMovie content={mainSeries} />
            </div>
            <div className="flex h-full w-full flex-col space-y-24 pl-12">
                <MovieScroll title="Em alta" movies={movies} />
                <MovieScroll title="Lançamentos" movies={movies} />
            </div>
        </div>
    )
}
