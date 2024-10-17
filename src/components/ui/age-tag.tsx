import * as React from 'react'

interface AgeTagProps {
    age: string | undefined
}
const AgeTag: React.FC<AgeTagProps> = ({ age }) => {
    let plus = false
    if (age === 'False') {
        age = 'L'
    } else {
        age = '18'
        plus = true
    }

    if (!age) {
        age = 'L'
    }

    return (
        <div className="flex h-6 w-8 items-center justify-center rounded-sm bg-gray-800 text-xs text-white">
            {plus && <span className="pr-[1px]">+</span>}
            <span>{age}</span>
        </div>
    )
}

export { AgeTag }
