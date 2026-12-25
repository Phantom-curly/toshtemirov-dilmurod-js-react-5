import { NextResponse, type NextRequest } from 'next/server'

const COOKIE = 'guest_session_id'

export async function proxy(request: NextRequest) {
    if (request.cookies.has(COOKIE)) return NextResponse.next()

    const res = await fetch(
        `https://api.themoviedb.org/3/authentication/guest_session/new?api_key=${process.env.TMDB_API_KEY}`,
        { cache: 'no-store' }
    ).catch(() => null)

    if (!res?.ok) return NextResponse.next()

    const { guest_session_id } = await res.json()

    request.cookies.set(COOKIE, guest_session_id) 
    const response = NextResponse.next({ request })
    response.cookies.set(COOKIE, guest_session_id, { httpOnly: true }) 
    return response
}

export const config = { matcher: ['/', '/rated'] }