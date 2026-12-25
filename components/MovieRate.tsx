'use client'

import { message, Rate } from 'antd'
import { rateMovie } from '@/app/actions'
import { useRatings } from './RatingsProvider'

export default function MovieRate({ movieId }: { movieId: number }) {
    const { ratings, setRating } = useRatings()
    const [messageApi, contextHolder] = message.useMessage()

    async function handleChange(value: number) {
        const previous = ratings[movieId] ?? 0
        setRating(movieId, value) 
        try {
            await rateMovie(movieId, value)
        } catch {
            setRating(movieId, previous)
            messageApi.error('Could not save your rating')
        }
    }

    return (
        <>
            {contextHolder}
            <Rate count={10} allowHalf value={ratings[movieId] ?? 0} onChange={handleChange} style={{ fontSize: 20}} />
        </>
    )
}