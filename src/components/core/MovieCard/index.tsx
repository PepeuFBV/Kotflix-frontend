import { Movie } from '@/types/movie'
import Image from 'next/image'

const MovieCard = ({ movie }: { movie: Movie }) => {
    const posterSrc = movie.poster_path ?? '/empty-movie.png'

    return (
        <div className="flex h-full w-40 cursor-pointer flex-col">
            <Image
                src={posterSrc}
                alt={movie.title}
                className="h-64 w-full rounded-lg object-cover"
                width={300}
                height={450}
                loading="lazy"
                quality={100}
            />
            <div className="mx-1 flex w-full flex-col">
                <h2 className="mt-2 text-lg font-semibold">{movie.title}</h2>
                {movie.release_date && (
                    <p className="text-sm">{movie.release_date}</p>
                )}
            </div>
        </div>
    )
}

export default MovieCard
