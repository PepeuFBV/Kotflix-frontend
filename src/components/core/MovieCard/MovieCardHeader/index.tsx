import { Movie } from '@/types/movie'
import { Season, Series } from '@/types/series'
import { AgeTag } from '@/components/ui/age-tag'
import { Rating } from '@mui/material'

import { cn } from '@/lib/utils'

interface MovieCardHeaderProps {
    content: Movie | Series
    className?: string
}
const MovieCardHeader: React.FC<MovieCardHeaderProps> = ({
    content,
    className,
}) => {
    const isSeries = (content: Movie | Series): content is Series => {
        return (content as Series).seasons !== undefined
    }

    function calculateNumSeasons(seasons: Season[] | undefined): string {
        if (!seasons) {
            return ''
        }
        const num = seasons.length
        if (num === 1) {
            return `${num} temporada`
        } else {
            return `${num} temporadas`
        }
    }

    console.log((content.title ?? 'Untitled') + content.score)

    return (
        <div className={cn('flex flex-col space-y-1', className)}>
            <div className="flex items-center space-x-4">
                <div className="flex min-w-fit flex-col justify-start">
                    <h3 className="min-w-fit text-xl">{content.title}</h3>
                    {content.alternativeTitle &&
                        content.alternativeTitle !== content.title && (
                            <p className="ml-1 text-sm font-thin">
                                {content.alternativeTitle}
                            </p>
                        )}
                </div>
                <div className="w-px self-stretch bg-gradient-to-tr from-transparent via-neutral-500 opacity-20 dark:opacity-100"></div>
                <div className="flex flex-col space-y-2">
                    <div className="flex items-center space-x-2">
                        <AgeTag age={content.rating} />
                        <p className="text-sm">
                            {content.releaseDate?.substring(6, 10)}
                        </p>
                        <p className="text-sm underline">
                            {content.duration} mins
                        </p>
                    </div>
                    <div className="flex items-center space-x-2">
                        <p className="w-fit rounded-sm bg-slate-600 px-1 text-sm">
                            {content.language}
                        </p>
                        {content.genre && (
                            <p className="w-fit text-sm">
                                {content.genre.join(', ')}
                            </p>
                        )}
                    </div>
                    <div className="flex flex-col space-y-1">
                        <div className="flex items-center space-x-1">
                            <p className="text-sm">Diretor: </p>
                            <p className="text-sm">
                                {content.directors?.join(', ')}
                            </p>
                        </div>
                        <div>
                            <p className="text-xs">
                                Atores: {content.actors?.join(', ')}
                            </p>
                        </div>
                    </div>
                </div>
                {isSeries(content) && (
                    <div className="flex h-full items-center space-x-3">
                        <div className="w-px self-stretch bg-gradient-to-tr from-transparent via-neutral-500 opacity-20 dark:opacity-100"></div>
                        <div className="flex items-center space-x-4">
                            <p className="text-md whitespace-nowrap">
                                {calculateNumSeasons(content.seasons)}
                            </p>
                        </div>
                    </div>
                )}
            </div>
            <div className="flex flex-col">
                <Rating
                    name="read-only"
                    value={content.score ?? 3}
                    readOnly
                    precision={0.1}
                />
                <p className="text-xs">
                    {content.score ? content.score.toFixed(2) : 'N/A'}
                </p>
            </div>
        </div>
    )
}

export default MovieCardHeader
