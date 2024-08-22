import { Movie } from '@/types/movie'

const MovieCard = ({ movie }: { movie: Movie }) => {
    return (
        <div className="flex h-full w-40 flex-col">
            <img
                src={movie.poster_path}
                alt={movie.title}
                className="h-64 w-full object-cover"
            />
            <h2 className="mt-2 text-lg font-bold">{movie.title}</h2>
            <p className="text-sm">{movie.release_date}</p>
        </div>
    )
}

export default MovieCard
