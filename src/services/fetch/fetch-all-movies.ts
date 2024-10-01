'use client'

import { Movie } from '@/types/movie'

export default async function fetchAllMovies(): Promise<{ movies: Movie[] }> {
    try {
        const response = await fetch('http://localhost:8080/movies', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        })
        const data = await response.json()
        const moviesResponse: Movie[] = data.map((movie: any) => ({
            id: movie.id,
            title: movie.title,
            overview: movie.description,
            release_date: movie.releaseDate,
            duration: movie.duration,
            rating: movie.rating,
            image_path: movie.imageUrl,
            poster_path: movie.posterUrl,
            video_path: movie.videoUrl,
        }))
        return { movies: moviesResponse }
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error('Server Connection Error')
        }
        throw error
    }
}
