'use client'

import * as React from 'react'
import { motion } from 'framer-motion'

import { cn } from '@/lib/utils'

const Steps = React.forwardRef<
    React.ElementRef<'div'>,
    React.ComponentPropsWithoutRef<'div'> & {
        current?: number
        size?: 'small' | 'medium' | 'large'
    }
>(({ current = 1, size = 'medium', className, ...props }, ref) => {
    const steps = [1, 2, 3]

    return (
        <div
            ref={ref}
            {...props}
            className={cn(
                'mt-14 flex flex-col items-center justify-center space-y-2 md:mt-0',
                className
            )}
        >
            <h2 className="text-xl md:text-2xl">
                Passo {current} de {steps[2]}
            </h2>
            <div
                className={cn(
                    'flex items-center space-x-3',
                    size === 'small' && 'text-sm',
                    size === 'medium' && 'text-base',
                    size === 'large' && 'text-lg'
                )}
            >
                {steps.map((step) => (
                    <motion.div
                        key={step}
                        className={cn(
                            'h-6 w-6 rounded-full border-2',
                            step <= current
                                ? 'border-primary'
                                : 'border-gray-300'
                        )}
                        initial={{ backgroundColor: 'transparent', y: 20 }}
                        animate={{
                            backgroundColor:
                                step <= current
                                    ? 'hsl(270, 100%, 50%)'
                                    : 'transparent',
                            y: 0,
                        }}
                        whileHover={
                            step <= current
                                ? { y: 5 }
                                : {
                                      x: [0, -2, 2, -2, 2, 0],
                                      transition: { duration: 0.2 },
                                  }
                        }
                        transition={{
                            type: 'spring',
                            duration: 0.5,
                            delay: step * 0.2,
                        }}
                    />
                ))}
            </div>
        </div>
    )
})
Steps.displayName = 'Steps'

export { Steps }
