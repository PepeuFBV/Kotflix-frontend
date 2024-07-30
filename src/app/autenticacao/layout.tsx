import Logo from '@/components/core/Logo'

export default function AutenticacaoLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <div className="min-h-screen w-full">
            <Logo className="absolute left-0 top-0 ml-6 mt-6" />
            {children}
        </div>
    )
}
