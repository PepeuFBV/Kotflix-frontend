import MovieCard from '@/components/core/MovieCard'
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '@/components/ui/carousel'

interface MovieListProps {
    title: string
    content: any[]
}
const MovieList: React.FC<MovieListProps> = ({ title, content }) => {
    return (
        <div className="flex h-full w-full flex-col items-start space-y-2">
            <h2 className="pl-3 text-2xl font-semibold text-gray-800 dark:text-white">
                {title}
            </h2>
            <Carousel
                opts={{
                    align: 'start',
                    loop: true,
                }}
                className="w-full"
            >
                <CarouselContent>
                    {content.map((movie) => (
                        <CarouselItem
                            key={movie.id}
                            className="basis-[12%] pl-[11rem]"
                        >
                            <MovieCard movie={movie} />
                        </CarouselItem>
                    ))}
                </CarouselContent>
                <CarouselPrevious className="z-10 ml-16" />
                <CarouselNext className="z-10 mr-16" />
            </Carousel>
        </div>
    )
}

export default MovieList
