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

interface MovieListProps {
    title: string
    content: any[]
}
const MovieScroll: React.FC<MovieListProps> = ({ title, content }) => {
    return (
        <div className="flex h-full w-full flex-col items-start space-y-2">
            <div>
                <h2 className="pl-3 text-2xl font-semibold text-gray-800 dark:text-white">
                    {title}
                </h2>
                {title === 'Recomendados' && (
                    <p className="pl-3 text-sm text-gray-500 dark:text-gray-400">
                        Baseado no seu histórico
                    </p>
                )}
            </div>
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
                    {content.map((movie) => (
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
                                            <MovieCardHeader content={movie} />
                                        </DialogTitle>
                                    </DialogHeader>
                                    <DialogDescription>
                                        <MovieCardContent content={movie} />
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

export default MovieScroll
