'use client'

import { createContext, useContext, useState, type ReactNode } from 'react'

type Ratings = Record<number, number>

const RatingsContext = createContext({
    ratings: {} as Ratings,
    setRating: (_id: number, _value: number) => {},
})

export const useRatings = () => useContext(RatingsContext)

export default function RatingsProvider({ initial, children }: { initial: Ratings; children: ReactNode }) {
    const [ratings, setRatings] = useState(initial)

    function setRating(id: number, value: number) {
        setRatings((prev) => ({ ...prev, [id]: value }))
    }

    return <RatingsContext.Provider value={{ ratings, setRating }}>{children}</RatingsContext.Provider>
}