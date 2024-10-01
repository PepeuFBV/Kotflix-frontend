type Movie = {
    id: number
    title: string
    poster_path?: string
    video_path?: string
    image_path?: string
    release_date?: string
    overview?: string
    duration?: number
    rating?: string
    genres?: string[]
    director?: string[]
    cast?: string[]
}

export type { Movie }
