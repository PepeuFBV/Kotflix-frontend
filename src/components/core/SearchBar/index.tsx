'use client'

import { Input } from '@/components/ui/input'
import { MdOutlineSearch } from 'react-icons/md'

import { cn } from '@/lib/utils'
import { useRef } from 'react'

interface SearchBarProps {
    className?: string
}

const SearchBar: React.FC<SearchBarProps> = ({ className }) => {
    const inputRef = useRef<HTMLInputElement>(null) // Fixed typo

    // function to get ENTER key press and focus on search
    function enterKey(e: React.KeyboardEvent<HTMLInputElement>) {
        if (e.key === 'Enter' && document.activeElement === e.currentTarget) {
            trigger(inputRef.current?.value || '')
        }
    }

    function trigger(search: string) {
        if (search === '') return
        console.log('Search:', search)
    }

    return (
        <div className={cn('right-44 top-7 w-72', className)}>
            <div className="relative w-full">
                <Input
                    placeholder="Buscar"
                    onKeyDown={enterKey}
                    ref={inputRef}
                />{' '}
                {/* Added ref */}
                <MdOutlineSearch
                    className="absolute right-3 top-3 cursor-pointer text-muted-foreground"
                    onClick={() => trigger(inputRef.current?.value || '')}
                />
            </div>
        </div>
    )
}

export default SearchBar
