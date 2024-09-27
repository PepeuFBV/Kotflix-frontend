import { Movie } from '@/types/movie'
import Image from 'next/image'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'

const MovieCard = ({ movie }: { movie: Movie }) => {
    const posterSrc = movie.poster_path ?? '/empty-movie.png'

    return (
        <Dialog key={movie.id}>
            <DialogTrigger className="flex h-full w-40 cursor-pointer flex-col">
                <Image
                    src={posterSrc}
                    alt={movie.title}
                    className="h-64 w-full cursor-pointer rounded-lg object-cover"
                    width={300}
                    height={450}
                    loading="lazy"
                    quality={100}
                />
                <div className="mx-1 flex w-full flex-col">
                    <h2 className="mt-2 text-lg font-semibold">
                        {movie.title}
                    </h2>
                    {movie.release_date && (
                        <p className="text-sm">{movie.release_date}</p>
                    )}
                </div>
            </DialogTrigger>
            <DialogContent className="flex flex-col items-center">
                <DialogHeader>
                    <DialogTitle>{movie.title}</DialogTitle>
                </DialogHeader>
                <Image
                    src={posterSrc}
                    alt={movie.title}
                    className="h-64 w-full cursor-pointer rounded-lg object-cover"
                    width={300}
                    height={450}
                    loading="lazy"
                    quality={100}
                />
                <DialogDescription>{movie.overview}</DialogDescription>
            </DialogContent>
        </Dialog>
    )
}

export default MovieCard
