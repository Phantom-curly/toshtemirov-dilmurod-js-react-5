import MovieList from '@/components/MovieList'
import { searchMovies } from '@/services/movieService'

export const dynamic = 'force-dynamic'


export default async function Home() {
    const { results } = await searchMovies('return')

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
            {' '}
            <MovieList movies={results} />
        </main>
    )
}
