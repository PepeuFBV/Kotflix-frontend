import { cn } from '@/lib/utils'

interface HeaderContentProps {
    className?: string
}
const HeaderContent: React.FC<HeaderContentProps> = ({ className }) => {
    return (
        <div className="my-10">
            <div className={cn('flex h-full w-full flex-col space-y-3 pr-2')}>
                <Option
                    title="Configurações"
                    icon={<></>}
                    description="Mude as configurações de sua conta"
                />
            </div>
        </div>
    )
}

interface OptionProps {
    title?: string
    icon?: React.ReactNode
    description?: string
    onClick?: () => void
    className?: string
}
const Option: React.FC<OptionProps> = ({
    title,
    icon,
    description,
    onClick,
    className,
}) => {
    return (
        <div
            className={cn(
                'flex h-full w-full flex-col space-y-1 rounded-lg border border-gray-600',
                className
            )}
            onClick={() => onClick}
        >
            {icon && <>{icon}</>}
            {title && (
                <h2 className="text-lg font-semibold text-neutral-900 dark:text-neutral-100">
                    {title}
                </h2>
            )}
            {description && (
                <p className="text-md text-neutral-700 dark:text-neutral-300">
                    {description}
                </p>
            )}
        </div>
    )
}

export default HeaderContent
