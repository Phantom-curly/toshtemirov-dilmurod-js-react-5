'use client'

import { createContext, useContext, type ReactNode } from 'react'
import type { Genre } from '@/types/movie'

const GenresContext = createContext<Genre[]>([])

export const useGenres = () => useContext(GenresContext)

export default function GenresProvider({ genres, children }: { genres: Genre[]; children: ReactNode }) {
    return <GenresContext.Provider value={genres}>{children}</GenresContext.Provider>
}