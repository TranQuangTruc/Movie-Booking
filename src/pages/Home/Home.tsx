import { useEffect, useState } from "react";
import MovieCard from "../../components/movie/MovieCard";
import { getMovies } from "../../services/movieService";
import type { Movie } from "../../types/movie";
import styles from "./Home.module.css";

export default function Home() {
  const [movies, setMovies] = useState<Movie[]>([]);

  useEffect(() => {
    getMovies().then(setMovies);
  }, []);

  return (
    <>
      <h1 className={styles.title}>Phim đang chiếu</h1>
      <div className={styles.grid}>
        {movies.map((movie) => (
          <MovieCard key={movie.id} movie={movie} />
        ))}
      </div>
    </>
  );
}
