import { Row, Col } from 'antd'
import type { Movie } from '@/types/movie'
import MovieCard from './MovieCard'

export default function MovieList({ movies }: { movies: Movie[] }) {
    return (
        <Row gutter={[36, 36]}>
            {movies.map((movie) => (
                <Col key={movie.id} xs={24} lg={12}>
                    <MovieCard movie={movie} />
                </Col>
            ))}
        </Row>
    )
}
