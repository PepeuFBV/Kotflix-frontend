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

                e.preventDefault() // prevent vertical scrolling, only allow horizontal scroll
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
        <div className="flex h-full w-full flex-col items-start">
            <h2 className="text-2xl font-bold text-gray-800">{title}</h2>
            <div
                ref={scrollRef}
                className="flex flex-row space-x-4"
                style={{
                    overflowX: 'auto', // allow horizontal scrolling
                    overflowY: 'hidden', // hide vertical scrollbar
                    scrollbarWidth: 'none', // for Firefox
                    msOverflowStyle: 'none', // for IE and Edge
                    WebkitOverflowScrolling: 'touch', // smooth scrolling for iOS
                }}
            >
                {movies.map((movie, index) => (
                    <MovieCard key={index} movie={movie} />
                ))}
            </div>
            <style jsx>{`
                div::-webkit-scrollbar {
                    display: none; // Hide scrollbar for Chrome, Safari, and Opera
                }
            `}</style>
        </div>
    )
}

export default MovieList
