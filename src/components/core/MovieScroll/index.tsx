import MovieCard from '@/components/core/MovieCard'
import {
    Carousel,
    CarouselContent,
    CarouselItem,
    CarouselNext,
    CarouselPrevious,
} from '@/components/ui/carousel'
// import Autoplay from 'embla-carousel-autoplay'

interface MovieListProps {
    title: string
    content: any[]
}
const MovieList: React.FC<MovieListProps> = ({ title, content }) => {
    // picks a random number between 8 and 20
    // const randomAutoPlay = Math.floor(Math.random() * 12) + 8

    return (
        <div className="flex h-full w-full flex-col items-start space-y-2">
            <h2 className="pl-3 text-2xl font-semibold text-gray-800 dark:text-white">
                {title}
            </h2>
            <Carousel
                opts={{
                    align: 'start',
                    loop: true,
                    dragFree: true,
                    watchDrag: false,
                }}
                // plugins={[
                //     Autoplay({
                //         delay: 1000 * randomAutoPlay,
                //     }),
                // ]}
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
