import React, { useRef, useEffect } from 'react'
import MovieCard from '@/components/core/MovieCard'

interface MovieListProps {
    title: string
    movies: any[]
}

const MovieList: React.FC<MovieListProps> = ({ title, movies }) => {
    const scrollRef = useRef<HTMLDivElement>(null)

    useEffect(() => {
        const handleWheel = (e: WheelEvent) => {
            if (scrollRef.current) {
                console.log('Wheel event detected: ' + e.deltaY) // debugging log

                //e.preventDefault() // prevent vertical scrolling, only allow horizontal scroll
                scrollRef.current.scrollLeft += e.deltaY // scroll horizontally based on vertical scroll direction
            }
        }

        const currentRef = scrollRef.current
        if (currentRef) {
            currentRef.addEventListener('wheel', handleWheel)
        }

        // cleanup event listener on component unmount
        return () => {
            if (currentRef) {
                currentRef.removeEventListener('wheel', handleWheel)
            }
        }
    }, [])

    return (
        <div className="flex h-full w-full flex-col items-start space-y-2 overflow-x-hidden">
            <h2 className="pl-3 text-2xl font-semibold text-gray-800 dark:text-white">
                {title}
            </h2>
            <div ref={scrollRef} className="flex flex-row space-x-4">
                {movies.map((movie, index) => (
                    <MovieCard key={index} movie={movie} />
                ))}
            </div>
        </div>
    )
}

export default MovieList
