import type { Metadata } from 'next'
import { Inter, Albert_Sans } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { Toaster } from '@/components/ui/toaster'

const inter = Inter({ subsets: ['latin'] })
const albertSans = Albert_Sans({ subsets: ['latin'] })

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
        <html lang="pt-br" suppressHydrationWarning>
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
