'use client'

import * as React from 'react'
import { cn } from '@/lib/utils'

export interface SpinnerProps {
    className?: string
    hidden?: boolean
}
const Spinner: React.FC<SpinnerProps> = ({ className, hidden, ...props }) => {
    return (
        <div
            {...props}
            className={cn(
                'inline-block h-4 w-4 animate-spin rounded-full border-2 border-solid border-current border-r-transparent align-[-0.125em] motion-reduce:animate-[spin_1.5s_linear_infinite]',
                hidden && 'hidden',
                className
            )}
            role="status"
        />
    )
}
Spinner.displayName = 'Spinner'

export { Spinner }
