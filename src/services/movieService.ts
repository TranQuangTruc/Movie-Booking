import { supabase } from "./supabase";
import type { Movie, Showtime } from "../types/movie";

const movieColumns =
  "id, title, genre, duration, description, posterUrl:poster_url";
const showtimeColumns = "id, time, room, price, movieId:movie_id";

export async function getMovies(): Promise<Movie[]> {
  const { data, error } = await supabase
    .from("movies")
    .select(movieColumns)
    .order("id");
  if (error) throw error;
  return data;
}

export async function getMovieById(id: number): Promise<Movie | null> {
  const { data, error } = await supabase
    .from("movies")
    .select(movieColumns)
    .eq("id", id)
    .maybeSingle();
  if (error) throw error;
  return data;
}

export async function getShowtimes(movieId: number): Promise<Showtime[]> {
  const { data, error } = await supabase
    .from("showtimes")
    .select(showtimeColumns)
    .eq("movie_id", movieId)
    .order("time");
  if (error) throw error;
  return data;
}
