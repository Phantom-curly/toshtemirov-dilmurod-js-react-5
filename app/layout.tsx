import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'
import { AntdRegistry } from '@ant-design/nextjs-registry'
import OfflineAlert from '@/components/OfflineAlert'
import { getGenres, getUserRatings } from '@/services/movieService'
import GenresProvider from '@/components/GenresProvider'
import RatingsProvider from '@/components/RatingsProvider'
import NavTabs from '@/components/NavTabs'

const geistSans = Geist({
    variable: '--font-geist-sans',
    subsets: ['latin'],
})

const geistMono = Geist_Mono({
    variable: '--font-geist-mono',
    subsets: ['latin'],
})

export const metadata: Metadata = {
    title: 'Movie Search',
    description: 'Search movies with the TMDB API',
}

export default async function RootLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const [genres, ratings] = await Promise.all([
        getGenres().catch(() => []),
        getUserRatings().catch((): Record<number, number> => ({})),
    ])

    return (
        <html lang="en">
            <body>
                <AntdRegistry>
                    <GenresProvider genres={genres}>
                        <RatingsProvider initial={ratings}>
                            <main
                                style={{
                                    maxWidth: 1010,
                                    margin: '0 auto',
                                    padding: 32,
                                    background: '#fff',
                                    boxSizing: 'border-box',
                                    minHeight: '100vh',
                                }}
                            >
                                <NavTabs />
                                {children}
                            </main>
                        </RatingsProvider>
                    </GenresProvider>
                    <OfflineAlert />
                </AntdRegistry>
            </body>
        </html>
    )
}
