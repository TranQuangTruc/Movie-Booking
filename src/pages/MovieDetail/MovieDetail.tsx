import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { getMovieById, getShowtimes } from "../../services/movieService";
import type { Movie, Showtime } from "../../types/movie";
import { formatPrice } from "../../utils/format";
import styles from "./MovieDetail.module.css";

export default function MovieDetail() {
  const { id } = useParams();
  const [movie, setMovie] = useState<Movie | null>();
  const [showtimes, setShowtimes] = useState<Showtime[]>([]);

  useEffect(() => {
    getMovieById(Number(id)).then(setMovie);
    getShowtimes(Number(id)).then(setShowtimes);
  }, [id]);

  if (movie === undefined) return <p>Đang tải...</p>;
  if (movie === null) return <p>Không tìm thấy phim.</p>;

  return (
    <div className={styles.detail}>
      <img src={movie.posterUrl} alt={movie.title} className={styles.poster} />

      <div>
        <h1>{movie.title}</h1>
        <p className={styles.meta}>
          {movie.genre} · {movie.duration} phút
        </p>
        <p>{movie.description}</p>

        <h2 className={styles.heading}>Suất chiếu hôm nay</h2>
        <div className={styles.showtimes}>
          {showtimes.map((showtime) => (
            <Link
              key={showtime.id}
              to={`/movies/${movie.id}/seats?showtime=${showtime.id}`}
              className={styles.showtime}
            >
              <strong>{showtime.time}</strong>
              <span>
                {showtime.room} · {formatPrice(showtime.price)}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
