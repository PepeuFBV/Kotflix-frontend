import type { Metadata } from 'next'
import { Inter, Albert_Sans } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ subsets: ['latin'] })
const albertSans = Albert_Sans({ subsets: ['latin'] })

export const metadata: Metadata = {
    title: 'Kotflix',
    description: 'Serviço de streaming de suas séries e filmes favoritos',
    abstract:
        'Serviço de streaming de suas séries e filmes favoritos, com uma vasta biblioteca de conteúdo, assista quando e onde quiser',
    keywords: ['streaming', 'filmes', 'séries', 'kotflix'],
    icons: {
        icon: '/icons/icon.ico',
        apple: '/icons/apple-touch-icon.png',
    },
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="pt-br" suppressHydrationWarning>
            <head>
                <script src="http://localhost:8097"></script>
            </head>
            <body className={albertSans.className}>
                <ThemeProvider
                    attribute="class"
                    defaultTheme="dark"
                    enableSystem
                    disableTransitionOnChange
                >
                    <div className="min-h-screen w-full">{children}</div>
                    <Toaster />
                </ThemeProvider>
            </body>
        </html>
    )
}
