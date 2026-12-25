import { Suspense } from 'react'
import PageSpinner from '@/components/PageSpinner'
import RatedResults from '@/components/RatedResults'

export default async function RatedPage({ searchParams }: { searchParams: Promise<{ page?: string }> }) {
    const page = Math.max(Math.floor(Number((await searchParams).page)) || 1, 1)

    return (
        <Suspense key={page} fallback={<PageSpinner />}>
            <RatedResults page={page} />
        </Suspense>
    )
}