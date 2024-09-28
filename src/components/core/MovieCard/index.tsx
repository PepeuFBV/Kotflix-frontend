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
        const posterSrc = movie.poster_path ?? '/empty-movie.png'

        return (
            <div
                ref={ref}
                className={cn(
                    'flex h-full w-40 cursor-pointer flex-col',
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
                <h2 className="mt-2 text-lg font-semibold">{movie.title}</h2>
                {movie.release_date && (
                    <p className="text-sm">{movie.release_date}</p>
                )}
            </div>
        )
    }
)

MovieCard.displayName = 'MovieCard'

export default MovieCard
