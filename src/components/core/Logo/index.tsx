import Image from 'next/image'
import Link from 'next/link'

interface LogoProps {
    props?: any
    className?: string
    width?: number
    height?: number
}
const Logo: React.FC<LogoProps> = ({
    props,
    className,
    width = 200,
    height = 200,
}) => {
    return (
        <Link href="/" className={className}>
            <Image
                {...props}
                src="/logo.png"
                alt="Logo"
                quality={100}
                loading="eager"
                priority
                width={width}
                height={height}
            />
        </Link>
    )
}

export default Logo
