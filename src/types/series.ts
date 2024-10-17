type Series = {
    id: number
    modelId?: number
    title?: string
    alternativeTitle?: string
    language?: string
    description?: string
    genre?: string[]
    releaseDate?: string
    duration?: number
    rating?: string
    score?: number
    directors?: string[]
    actors?: string[]
    posterUrl?: string
    videoUrl?: string
    imageUrl?: string

    seasons?: Season[]
}

type Season = {
    id: number
    episodes?: number
}

export type { Series, Season }
