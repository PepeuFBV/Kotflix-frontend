import { cn } from '@/lib/utils'
import { Button } from '@/components/ui/button'
import { Movie } from '@/types/movie'
import { Series } from '@/types/series'
import { MdInfoOutline } from 'react-icons/md'
import {
    Popover,
    PopoverContent,
    PopoverTrigger,
} from '@/components/ui/popover'

interface InfoCardProps {
    className?: string
    content: Movie | Series
}
const InfoButton: React.FC<InfoCardProps> = ({ className, content }) => {
    return (
        <Popover>
            <PopoverTrigger className={cn('', className)}>
                <Button
                    variant="secondary"
                    size="lg"
                    className="flex items-center justify-center space-x-2 text-sm"
                >
                    <MdInfoOutline size={24} />
                    <p>Informações</p>
                </Button>
            </PopoverTrigger>
            <PopoverContent side="right" className="w-[40rem]">
                <div className="flex flex-col space-y-2 p-4">
                    <div className="flex items-center space-x-2">
                        <h2 className="text-2xl">{content.title}</h2>
                        <p className="text-md">{content.release_date}</p>
                    </div>
                </div>
            </PopoverContent>
        </Popover>
    )
}

export default InfoButton
