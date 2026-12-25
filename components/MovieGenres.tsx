'use client'

import { Tag } from 'antd'
import { useGenres } from './GenresProvider'
import styles from './MovieCard.module.css'

export default function MovieGenres({ ids }: { ids: number[] }) {
    const genres = useGenres()

    return (
        <div className={styles.tags}>
            {genres
                .filter((genre) => ids.includes(genre.id))
                .map((genre) => (
                    <Tag key={genre.id} variant="outlined" className={styles.tag}>
                        {genre.name}
                    </Tag>
                ))}
        </div>
    )
}