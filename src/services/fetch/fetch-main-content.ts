'use client'

import { Movie } from '@/types/movie'
import { Series } from '@/types/series'

// for now only returns a random Movie
export default async function fetchMainContent(): Promise<{
    movie: Movie
    //series: Series
}> {
    try {
        const response = await fetch('http://localhost:8080/movies/random', {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
            },
        })
        const data = await response.json()
        const movie: Movie = {
            id: data.id,
            title: data.title,
            release_date: data.releaseDate,
            overview: data.description,
            duration: data.duration,
            rating: data.rating,
            genres: data.genre, // todo: fix this (backend not saving correctly)
            director: data.director,
            cast: data.actors,
            image_path: data.imageUrl,
            video_path: data.videoUrl,
            poster_path: data.posterUrl,
        }
        return { movie }
    } catch (error) {
        if (error instanceof TypeError) {
            throw new Error('Server Connection Error')
        }
        throw error
    }
}
