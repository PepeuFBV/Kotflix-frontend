import MovieCard from '@/components/core/MovieCard'
import { Movie } from '@/types/movie'
import { useRef, useCallback } from 'react'

interface MovieListProps {
    title: string
    movies: Movie[]
}

const MovieList: React.FC<MovieListProps> = ({ title, movies }) => {
    return (
        <div className="flex h-full w-full flex-col items-start">
            <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
            <div className="flex flex-row space-x-4 overflow-y-hidden overflow-x-clip">
                {movies.map((movie, index) => (
                    <MovieCard key={index} movie={movie} />
                ))}
            </div>
        </div>
    )
}

export default MovieList
