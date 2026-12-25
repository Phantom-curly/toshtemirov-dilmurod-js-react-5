import 'server-only'
import type { MoviesResponse } from '@/types/movie'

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
