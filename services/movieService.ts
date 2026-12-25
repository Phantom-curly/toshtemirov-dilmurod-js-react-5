import 'server-only'
import type { Genre, MoviesResponse } from '@/types/movie'
import { cookies } from 'next/headers'

const API_URL = 'https://api.themoviedb.org/3'

export async function searchMovies(
    query: string,
    page = 1,
): Promise<MoviesResponse> {
    const apiKey = process.env.TMDB_API_KEY
    if (!apiKey) throw new Error('api key is not set')

    const params = new URLSearchParams({
        api_key: apiKey,
        query,
        page: String(page),
    })
    const response = await fetch(`${API_URL}/search/movie?${params}`)
    if (!response.ok) throw new Error(`TMDB request failed: ${response.status}`)
    return response.json()
}

export async function getGenres(): Promise<Genre[]> {
    const res = await fetch(
        `https://api.themoviedb.org/3/genre/movie/list?api_key=${process.env.TMDB_API_KEY}`,
        { next: { revalidate: 86400 } } 
    )
    if (!res.ok) throw new Error('Could not load genres')
    const data = await res.json()
    return data.genres
}

export async function getRatedMovies(page = 1): Promise<MoviesResponse> {
    const sessionId = (await cookies()).get('guest_session_id')?.value
    const empty = { page, results: [], total_pages: 0, total_results: 0 }
    if (!sessionId) return empty

    const res = await fetch(
        `https://api.themoviedb.org/3/guest_session/${sessionId}/rated/movies?api_key=${process.env.TMDB_API_KEY}&page=${page}`,
        { cache: 'no-store' }
    )
    if (res.status === 404) return empty 
    if (!res.ok) throw new Error('Could not load rated movies')
    return res.json()
}

export async function getUserRatings(): Promise<Record<number, number>> {
    const first = await getRatedMovies()
    const rest = await Promise.all(
        Array.from({ length: first.total_pages - 1 }, (_, i) => getRatedMovies(i + 2))
    )
    const movies = [first, ...rest].flatMap((data) => data.results)
    return Object.fromEntries(movies.map((movie) => [movie.id, movie.rating ?? 0]))
}