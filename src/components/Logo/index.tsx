import Image from 'next/image';

interface LogoProps { props?: any; className?: string; }
const Logo: React.FC<LogoProps> = ({ props, className }) => {
    return (
        <Image {...props} className={className} src="/logo.png" alt="Logo" quality={100} loading='eager' width={200} height={200} />
    );
};

export default Logo;