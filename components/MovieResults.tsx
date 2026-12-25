import { Empty } from 'antd'
import MovieList from '@/components/MovieList'
import MoviePagination from '@/components/MoviePagination'
import { searchMovies } from '@/services/movieService'

export default async function MovieResults({ query, page }: { query: string; page: number }) {
    const { results, total_pages, total_results } = await searchMovies(query, page)

    if (results.length === 0) return <Empty description="No movies found" />
    const total = total_pages > 500 ? 500 * 20 : total_results

    return (
        <>
            <MovieList movies={results} />
            <MoviePagination current={page} total={total} />
        </>
    )
}