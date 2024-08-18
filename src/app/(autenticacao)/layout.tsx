import Logo from '@/components/core/Logo'

export default function AutenticacaoLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <div className="min-h-screen w-full">
            <div className="absolute flex w-full max-md:left-0 max-md:top-0 max-md:justify-center">
                <Logo className="ml-6 mt-6" />
            </div>
            {children}
        </div>
    )
}
