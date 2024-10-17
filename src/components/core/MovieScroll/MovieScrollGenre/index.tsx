import MovieCard from '@/components/core/MovieCard'
import MovieCardContent from '@/components/core/MovieCard/MovieCardContent'
import MovieCardHeader from '@/components/core/MovieCard/MovieCardHeader'
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '@/components/ui/carousel'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from '@/components/ui/dialog'
import { useEffect, useState } from 'react'
import axiosInstance, { setAuthToken } from '@/services/axios/axios-instance'
import { toast } from '@/components/ui/use-toast'
import { Movie } from '@/types/movie'
import { getSessionStorage } from '@/services/session-storage/session-data'

interface MovieListGenreProps {
    title: string
    genre: string
    num: number
    offset: number
}
const MovieScrollGenre: React.FC<MovieListGenreProps> = ({
    genre,
    num,
    offset,
}) => {
    const [content, setContent] = useState<any[]>([])

    useEffect(() => {
        const token = getSessionStorage('token')
        if (!token) {
            toast({
                variant: 'destructive',
                title: 'Erro',
                description: 'Sessão expirada',
            })
        } else {
            setAuthToken(token)
        }
        fetchMoviesByGenres()
    }, [])

    async function fetchMoviesByGenres() {
        const genreList = []
        genreList.push(genre)
        axiosInstance
            .get(`/movies/genre/${num}/${offset}`, {
                params: {
                    genres: genreList.join(','),
                },
            })
            .then((res) => {
                const movies: Movie[] = res.data
                setContent(movies)
            })
            .catch((error) => {
                // toast({
                //     variant: 'destructive',
                //     title: 'Erro',
                //     description: 'Sessão expirada',
                // })
            })
    }

    if (!content || content.length === 0) {
        return null
    } else {
        return (
            <div className="flex h-full w-full flex-col items-start space-y-2">
                <h2 className="pl-3 text-2xl font-semibold text-gray-800 dark:text-white">
                    {genre}
                </h2>
                <Carousel
                    opts={{
                        align: 'start',
                        loop: true,
                        dragFree: true,
                        watchDrag: false,
                    }}
                    className="w-full"
                >
                    <CarouselContent className="flex">
                        {content &&
                            content.map((movie) => (
                                <CarouselItem
                                    key={movie.id}
                                    className="xxs:basis-[54%] xs:basis-[38%] sm:basis-[28%] md:basis-[23%] lg:basis-[17%] xl:basis-[14%] 2xl:basis-[12%]"
                                >
                                    <Dialog>
                                        <DialogTrigger>
                                            <MovieCard
                                                movie={movie}
                                                className="cursor-pointer"
                                            />
                                        </DialogTrigger>
                                        <DialogContent>
                                            <DialogHeader>
                                                <DialogTitle>
                                                    <MovieCardHeader
                                                        content={movie}
                                                    />
                                                </DialogTitle>
                                            </DialogHeader>
                                            <DialogDescription>
                                                <MovieCardContent
                                                    content={movie}
                                                />
                                            </DialogDescription>
                                        </DialogContent>
                                    </Dialog>
                                </CarouselItem>
                            ))}
                    </CarouselContent>
                    <CarouselPrevious className="top-[35%] z-10 ml-16" />
                    <CarouselNext className="top-[35%] z-10 mr-16" />
                </Carousel>
            </div>
        )
    }
}

export default MovieScrollGenre
