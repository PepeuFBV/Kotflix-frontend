import * as React from 'react'

import { cn } from '@/lib/utils'

export interface ProgressBarProps {
    progress: number // 0 - 100
    className?: string
}
const ProgressBar: React.FC<ProgressBarProps> = ({
    className,
    progress,
    ...props
}) => {
    // Ensure progress is within the valid range
    if (progress < 0) progress = 0
    if (progress > 100) progress = 100

    return (
        <div
            className={cn(
                'relative h-1 w-[200%] overflow-hidden rounded-lg bg-neutral-300',
                className
            )}
            {...props}
        >
            <div
                className={cn('absolute h-full bg-black')}
                style={{ width: `${progress}%` }}
            ></div>
        </div>
    )
}
ProgressBar.displayName = 'ProgressBar'

export { ProgressBar }
