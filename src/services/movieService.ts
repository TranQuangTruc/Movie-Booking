import { movies } from "../data/movies";
import { showtimes } from "../data/showtimes";
import type { Movie, Showtime } from "../types/movie";

export async function getMovies(): Promise<Movie[]> {
  return movies;
}

export async function getMovieById(id: number): Promise<Movie | null> {
  return movies.find((movie) => movie.id === id) ?? null;
}

export async function getShowtimes(movieId: number): Promise<Showtime[]> {
  return showtimes.filter((showtime) => showtime.movieId === movieId);
}
