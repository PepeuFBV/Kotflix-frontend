type Movie = {
    poster: any
    id: number
    title: string
    alternateTitle?: string
    posterPath?: string
    videoPath?: string
    imagePath?: string
    startDate?: string
    endDate?: string
    overview?: string
    duration?: number
    averageRating?: string
    genres?: string[]
    originalLanguage?: string
    director?: string[]
    cast?: string[]
    isAdult?: boolean
}

export type { Movie }
