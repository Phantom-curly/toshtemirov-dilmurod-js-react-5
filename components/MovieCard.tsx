import Image from 'next/image'
import { Card, Tag } from 'antd'
import type { Movie } from '@/types/movie'
import { formatDate } from '@/utils/formatDate'
import { truncateText } from '@/utils/truncateText'
import styles from './MovieCard.module.css'

const PLACEHOLDER_GENRES = ['Action', 'Drama']

export default function MovieCard({ movie }: { movie: Movie }) {
    return (
        <Card
            variant="borderless"
            className={styles.card}
            style={{ boxShadow: '0 4px 20px rgba(0, 0, 0, 0.15)' }}
            styles={{ body: { padding: 0 } }}
        >
            <div className={styles.content}>
                {movie.poster_path ? (
                    <Image
                        src={`https://image.tmdb.org/t/p/w500${movie.poster_path}`}
                        alt={movie.title}
                        width={183}
                        height={280}
                        className={styles.poster}
                    />
                ) : (
                    <div className={styles.poster}>No poster</div>
                )}
                <div className={styles.info}>
                    <h2 className={styles.title}>{movie.title}</h2>
                    <p className={styles.date}>
                        {formatDate(movie.release_date)}
                    </p>
                    <div className={styles.tags}>
                        {PLACEHOLDER_GENRES.map((genre) => (
                            <Tag
                                key={genre}
                                variant="outlined" className={styles.tag}
                            >
                                {genre}
                            </Tag>
                        ))}
                    </div>
                    <p className={styles.overview}>
                        {truncateText(movie.overview, 180)}
                    </p>{' '}
                </div>
            </div>
        </Card>
    )
}
