import Image from 'next/image';
import Link from 'next/link';

interface LogoProps { props?: any; className?: string; }
const Logo: React.FC<LogoProps> = ({ props, className }) => {
	return (
		<Link href="/" className={className}>
			<Image {...props} src="/logo.png" alt="Logo" quality={100} loading='eager' width={200} height={200} />
		</Link >
	);
};

export default Logo;
