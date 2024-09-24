import * as React from 'react'

export interface AgeTagProps {
    age: number
    plus: boolean
}

const AgeTag: React.FC<AgeTagProps> = ({ age, plus }) => {
    return (
        <div className="flex h-6 w-8 items-center justify-center rounded-sm bg-gray-800 text-xs text-white">
            {plus && <span className="pr-[1px]">+</span>}
            <span>{age}</span>
        </div>
    )
}

export { AgeTag }
