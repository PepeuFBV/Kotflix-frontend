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

    return (
        <div className={cn('flex flex-col space-y-1', className)}>
            <div className="flex items-center space-x-4">
                <h3 className="text-xl">{content.title}</h3>
                <div className="w-px self-stretch bg-gradient-to-tr from-transparent via-neutral-500 opacity-20 dark:opacity-100"></div>
                <div className="flex items-center space-x-2">
                    <AgeTag age={content.rating} />
                    <p className="text-sm">2024</p>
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
            <Rating name="read-only" value={3} readOnly />
        </div>
    )
}

export default MovieCardHeader
