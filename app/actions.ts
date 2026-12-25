'use server'

import { cookies } from 'next/headers'

export async function rateMovie(movieId: number, value: number) {
    if (!Number.isInteger(movieId) || !(value >= 0 && value <= 10)) throw new Error('Bad input')

    const sessionId = (await cookies()).get('guest_session_id')?.value
    if (!sessionId) throw new Error('No guest session')

    const res = await fetch(
        `https://api.themoviedb.org/3/movie/${movieId}/rating?api_key=${process.env.TMDB_API_KEY}&guest_session_id=${sessionId}`,
        {
            method: value ? 'POST' : 'DELETE',
            headers: { 'Content-Type': 'application/json' },
            body: value ? JSON.stringify({ value }) : undefined,
        }
    )
    if (!res.ok) throw new Error('Could not save rating')
}