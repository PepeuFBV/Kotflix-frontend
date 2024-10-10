'use client'

import { Input } from '@/components/ui/input'
import { MdOutlineSearch } from 'react-icons/md'

import { cn } from '@/lib/utils'

interface SearchBarProps {
    className?: string
    setSearch: (newSearch: string) => void // useState function
    search: string // useState variable
    enterKey: () => void
    size?: string
}
const SearchBar: React.FC<SearchBarProps> = ({
    className,
    setSearch,
    search,
    enterKey,
    size = 'sm',
}) => {
    let sizeClass: string = 'w-72 h-10'
    let textClass: string = ''
    let iconSize: number = 16
    if (size === 'md') {
        sizeClass = 'w-96 h-14'
        textClass = 'text-xl'
        iconSize = 32
    }

    function setNewSearch(value: string) {
        setSearch(value)
    }

    function enterKeyTrigger(e: React.KeyboardEvent<HTMLInputElement>) {
        if (e.key === 'Enter') {
            enterKey()
        }
    }

    return (
        <div className={cn('relative', sizeClass, className)}>
            <Input
                placeholder="Buscar"
                value={search}
                onChange={(e) => setNewSearch(e.target.value)}
                onKeyDown={enterKeyTrigger}
                className={cn('h-full w-full', textClass)}
            />
            <MdOutlineSearch
                className="absolute right-3 top-3 cursor-pointer text-muted-foreground"
                size={iconSize}
                onClick={() => enterKey()}
            />
        </div>
    )
}

export default SearchBar
