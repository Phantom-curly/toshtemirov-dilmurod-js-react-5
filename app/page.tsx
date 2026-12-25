import { Suspense } from 'react'
import { Spin } from 'antd'
import MovieResults from '@/components/MovieResults'
import SearchInput from '@/components/SearchInput'

type HomeProps = {
    searchParams: Promise<{ query?: string; page?: string }>
}

export default async function Home({ searchParams }: HomeProps) {
    const params = await searchParams
    const query = params.query?.trim() || 'return'
    
    const page = Math.min(
        Math.max(Math.floor(Number(params.page)) || 1, 1),
        500,
    )

    const spinner = (
        <div style={{ display: 'flex', justifyContent: 'center', padding: 80 }}>
            <Spin size="large" />
        </div>
    )

    return (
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
            <SearchInput />
            <Suspense key={`${query}-${page}`} fallback={spinner}>
                <MovieResults query={query} page={page} />
            </Suspense>
        </main>
    )
}
