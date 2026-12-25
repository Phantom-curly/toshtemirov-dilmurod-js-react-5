import { Suspense } from 'react'
import MovieResults from '@/components/MovieResults'
import SearchInput from '@/components/SearchInput'
import PageSpinner from '@/components/PageSpinner'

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
    return (
        <>
            <SearchInput />
            <Suspense key={`${query}-${page}`} fallback={<PageSpinner />}>
                <MovieResults query={query} page={page} />
            </Suspense>
        </>
    )
}
