import { MdSettings } from 'react-icons/md'
import { cn } from '@/lib/utils'

interface HeaderContentProps {
    className?: string
    onClickSettings: () => void
}
const HeaderContent: React.FC<HeaderContentProps> = ({
    className,
    onClickSettings,
}) => {
    return (
        <div className="my-10">
            <div
                className={cn(
                    'flex h-full w-full flex-col space-y-3 pr-2',
                    className
                )}
            >
                <Option
                    title="Configurações"
                    icon={<MdSettings />}
                    description="Mude as configurações de sua conta"
                    onClick={() => onClickSettings()}
                />
            </div>
        </div>
    )
}

interface OptionProps {
    title?: string
    icon?: React.ReactNode
    description?: string
    onClick: () => void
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
                'flex h-full w-full cursor-pointer flex-col rounded-lg bg-background px-3 py-1 hover:bg-accent hover:text-foreground',
                className
            )}
            onClick={() => onClick()}
        >
            <div className="flex w-full items-center space-x-2">
                {icon && <>{icon}</>}
                {title && (
                    <h2 className="text-md text-neutral-900 dark:text-neutral-100">
                        {title}
                    </h2>
                )}
            </div>
            {description && (
                <p className="text-sm text-neutral-700 dark:text-neutral-400">
                    {description}
                </p>
            )}
        </div>
    )
}

export default HeaderContent
