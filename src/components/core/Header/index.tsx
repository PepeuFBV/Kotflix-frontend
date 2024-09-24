import Image from 'next/image'
import { Avatar } from '@mui/material'
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from '@/components/ui/sheet'
import { Button } from '@/components/ui/button'
import HeaderContent from '@/components/core/Header/HeaderContent'
import { useEffect, useState } from 'react'
import { cn } from '@/lib/utils'

interface HeaderProps {
    className?: string
    avatar?: string
    onClickSettings: () => void
}
const Header: React.FC<HeaderProps> = ({
    className,
    onClickSettings,
    ...props
}) => {
    const [isSheetOpen, setIsSheetOpen] = useState(false)

    useEffect(() => {
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'ArrowLeft') {
                setIsSheetOpen(true)
            }
        }

        window.addEventListener('keydown', handleKeyDown)

        return () => {
            window.removeEventListener('keydown', handleKeyDown)
        }
    }, [])

    return (
        <header
            className={cn(
                'flex h-24 w-full items-center justify-center space-x-2',
                className
            )}
            {...props}
        >
            <div className="ml-6 flex h-full w-full items-center justify-start space-x-6">
                <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
                    <SheetTrigger asChild>
                        {props.avatar ? (
                            <Avatar
                                src={props.avatar}
                                alt="Avatar do Usuário"
                                sx={{ height: '70px', width: '70px' }}
                                className="cursor-pointer"
                            />
                        ) : (
                            <Avatar
                                alt="Avatar"
                                sx={{ height: '56px', width: '56px' }}
                                className="cursor-pointer"
                            />
                        )}
                    </SheetTrigger>
                    <SheetContent side="left" className="w-64 md:w-96">
                        <SheetHeader className="space-y-0">
                            <SheetTitle>Nome da conta</SheetTitle>
                        </SheetHeader>
                        <HeaderContent
                            onClickSettings={() => onClickSettings()}
                        />
                        {/* <SheetFooter>
                            <SheetClose asChild>
                                <Button>Fechar</Button>
                            </SheetClose>
                        </SheetFooter> */}
                    </SheetContent>
                </Sheet>
                <Image
                    className="h-9 w-[7.75rem] cursor-pointer"
                    src="/logo.png"
                    alt="Logo Kotflix"
                    width={100}
                    height={100}
                    quality={100}
                    loading="eager"
                    onClick={() => window.location.reload()}
                />
            </div>
        </header>
    )
}

export default Header
