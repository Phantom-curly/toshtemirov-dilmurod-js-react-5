import Image from 'next/image'
import { Card, Tag } from 'antd'
import type { Movie } from '@/types/movie'
import { formatDate } from '@/utils/formatDate'
import { truncateText } from '@/utils/truncateText'
import styles from './MovieCard.module.css'
import MovieGenres from './MovieGenres'
import { ratingColor } from '@/utils/ratingColor'
import MovieRate from './MovieRate'

export default function MovieCard({ movie }: { movie: Movie }) {
    const rating = movie.vote_average.toFixed(1)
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
                    <div className={`${styles.poster} ${styles.noPoster}`}>
                        No poster
                    </div>
                )}
                <div className={styles.info}>
                    <span
                        className={styles.rating}
                        style={{ borderColor: ratingColor(Number(rating)) }}
                    >
                        {rating}
                    </span>
                    <h2 className={styles.title}>{movie.title}</h2>
                    <p className={styles.date}>
                        {formatDate(movie.release_date)}
                    </p>

                    <MovieGenres ids={movie.genre_ids} />

                    <p className={styles.overview}>
                        {truncateText(movie.overview, 120)}
                    </p>
                    <div className={styles.stars}>
                        <MovieRate movieId={movie.id} />
                    </div>
                </div>
            </div>
        </Card>
    )
}
