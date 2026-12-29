import { movies } from "../data/movies";
import type { Movie } from "../types/movie";

export async function getMovies(): Promise<Movie[]> {
  return movies;
}
