import { Series } from '@/types/series'
import { Movie } from '@/types/movie'
import { Button } from '@/components/ui/button'

import { cn } from '@/lib/utils'
import { MdOutlinePlayCircleFilled } from 'react-icons/md'

interface MovieCardContentProps {
    content: Movie | Series
    className?: string
}
const MovieCardContent: React.FC<MovieCardContentProps> = ({
    content,
    className,
}) => {
    const isSeries = (content: Movie | Series): content is Series => {
        return (content as Series).seasons !== undefined
    }

    return (
        <div className={cn('flex flex-col space-y-4', className)}>
            <h3>{content.description}</h3>
            <div className="flex justify-end">
                <Button
                    variant="default"
                    size="lg"
                    className="text-md h-14 py-4"
                >
                    <div className="flex flex-col">
                        <div className="flex flex-col space-y-0">
                            <div className="flex items-center space-x-1 text-lg">
                                <MdOutlinePlayCircleFilled size={24} />
                                <p>Assistir</p>
                            </div>
                            {
                                /* todo: add content bar, current season and episode if previously watched */
                                isSeries(content) ? (
                                    <p className="text-sm">S1 E1</p>
                                ) : (
                                    <p></p>
                                )
                            }
                        </div>
                    </div>
                </Button>
            </div>
        </div>
    )
}

export default MovieCardContent
