import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
    title: 'Kotflix',
    description: 'Streaming service for all your favorite tv shows and movies',
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="pt-br">
            <body className={inter.className}>
                <div className="min-h-screen w-full">{children}</div>
            </body>
        </html>
    )
}
