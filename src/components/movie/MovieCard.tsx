import { Link } from "react-router-dom";
import type { Movie } from "../../types/movie";
import styles from "./MovieCard.module.css";

export default function MovieCard({ movie }: { movie: Movie }) {
  return (
    <Link to={`/movies/${movie.id}`} className={styles.card}>
      <img src={movie.posterUrl} alt={movie.title} className={styles.poster} />
    </Link>
  );
}
