import * as React from 'react'
import { Movie } from '@/types/movie'
import Image from 'next/image'
import { cn } from '@/lib/utils'

interface MovieCardProps {
    movie: Movie
    className?: string
    onClick?: () => void
}

const MovieCard = React.forwardRef<HTMLDivElement, MovieCardProps>(
    ({ movie, className, onClick, ...props }, ref) => {
        const posterSrc = '/empty-movie.png' // todo: re-add this (movie.poster_path ?? '/empty-movie.png')

        return (
            <div
                ref={ref}
                className={cn(
                    'flex h-full w-40 cursor-pointer flex-col text-lg font-semibold',
                    className
                )}
                onClick={onClick}
                {...props}
            >
                <Image
                    src={posterSrc}
                    alt={movie.title}
                    className="h-64 w-full cursor-pointer rounded-lg object-cover"
                    width={300}
                    height={450}
                    loading="lazy"
                    quality={100}
                />
                <h2 className="mt-2">{movie.title}</h2>
            </div>
        )
    }
)

MovieCard.displayName = 'MovieCard'

export default MovieCard
