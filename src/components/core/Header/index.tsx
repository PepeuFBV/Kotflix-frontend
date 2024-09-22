import Image from 'next/image'
import { Avatar } from '@mui/material'

import { cn } from '@/lib/utils'

interface HeaderProps {
    className?: string
    avatar?: string
}
const Header: React.FC<HeaderProps> = ({ className, ...props }) => {
    return (
        <header
            className={cn(
                'flex h-24 w-full items-center justify-center space-x-2',
                className
            )}
            {...props}
        >
            <div className="ml-6 flex h-full w-full items-center justify-start space-x-6">
                {props.avatar ? (
                    <Avatar
                        src={props.avatar}
                        alt="Avatar do Usuário"
                        sx={{ height: '70px', width: '70px' }}
                    />
                ) : (
                    <Avatar
                        alt="Avatar"
                        sx={{ height: '56px', width: '56px' }}
                    />
                )}
                <Image
                    className="h-9 w-[7.75rem]"
                    src="/logo.png"
                    alt="Logo Kotflix"
                    width={100}
                    height={100}
                    quality={100}
                    loading="eager"
                />
            </div>
        </header>
    )
}

export default Header
