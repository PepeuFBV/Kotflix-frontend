'use client'

import * as React from 'react'
import { motion } from 'framer-motion'
import { useRouter } from 'next/navigation'
import { toast } from '@/components/ui/use-toast'

import { cn } from '@/lib/utils'

const Steps = React.forwardRef<
    React.ElementRef<'div'>,
    React.ComponentPropsWithoutRef<'div'> & {
        current?: number
        size?: 'small' | 'medium' | 'large'
    }
>(({ current = 1, size = 'medium', className, ...props }, ref) => {
    const steps = [1, 2, 3]

    const router = useRouter()

    function handleRoute(step: number, current: number) {
        if (step === 1 && current !== 1) {
            if (current < step) {
                // if the current step is less than the step we want to go to
                toast({
                    title: 'Por favor, complete o passo atual para prosseguir.',
                })
            } else {
                router.push('/autenticacao/cadastrar_se')
            }
        } else if (step === 2 && current !== 2) {
            if (current < step) {
                toast({
                    title: 'Por favor, complete o passo atual para prosseguir.',
                })
            } else {
                router.push('/autenticacao/cadastrar_se/codigo')
            }
        } else if (step === 3 && current !== 3) {
            if (current < step) {
                toast({
                    title: 'Por favor, complete o passo atual para prosseguir.',
                })
            } else {
                router.push('/autenticacao/cadastrar_se/pagamento')
            }
        }
    }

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
                        onClick={() => handleRoute(step, current)}
                        key={step}
                        className={cn(
                            'h-6 w-6 cursor-pointer rounded-full border-2',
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
