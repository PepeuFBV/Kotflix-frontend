'use client'

import { Input } from '@/components/ui/input'
import { MdOutlineSearch } from 'react-icons/md'

import { cn } from '@/lib/utils'

interface SearchBarProps {
    className?: string
}

const SearchBar: React.FC<SearchBarProps> = ({ className }) => {
    // function to get ENTER key press and focus on search
    function enterKey(e: React.KeyboardEvent<HTMLInputElement>) {
        if (e.key === 'Enter' && document.activeElement === e.currentTarget) {
            trigger()
        }
    }

    function trigger() {
        console.log('search')
    }

    return (
        <div className={cn('right-44 top-7 w-72', className)}>
            <div className="relative w-full">
                <Input placeholder="Buscar" onKeyDown={enterKey} />
                <MdOutlineSearch
                    className="absolute right-3 top-3 text-muted-foreground"
                    onClick={trigger}
                />
            </div>
        </div>
    )
}

export default SearchBar
