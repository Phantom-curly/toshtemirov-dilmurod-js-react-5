import { Empty } from 'antd'
import MovieList from '@/components/MovieList'
import MoviePagination from '@/components/MoviePagination'
import { getRatedMovies } from '@/services/movieService'

export default async function RatedResults({ page }: { page: number }) {
    const { results, total_results } = await getRatedMovies(page)

    if (results.length === 0) return <Empty description="No rated movies yet" />

    return (
        <>
            <MovieList movies={results} />
            <MoviePagination current={page} total={total_results} />
        </>
    )
}