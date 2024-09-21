import * as React from 'react'

import { cn } from '@/lib/utils'

export interface ProgressBarProps {
    progress: number // 0 - 100
    className: string
}

const ProgressBar: React.FC<ProgressBarProps> = (
    { className, progress, ...props },
    ref
) => {
    // Ensure progress is within the valid range
    const validProgress = Math.min(100, Math.max(0, progress))

    return (
        <div
            className={cn(
                'relative h-2 w-full overflow-hidden rounded-lg bg-neutral-300',
                className
            )}
            ref={ref}
            {...props}
        >
            <div
                className={cn('absolute h-full bg-black')}
                style={{ width: `${validProgress}%` }}
            ></div>
        </div>
    )
}
ProgressBar.displayName = 'ProgressBar'

export { ProgressBar }
