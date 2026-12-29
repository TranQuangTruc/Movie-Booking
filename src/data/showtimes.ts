import { movies } from "./movies";
import type { Showtime } from "../types/movie";

const slots = [
  { time: "09:30", room: "P1", price: 70000 },
  { time: "14:00", room: "P2", price: 85000 },
  { time: "19:45", room: "P1", price: 100000 },
];

export const showtimes: Showtime[] = movies.flatMap((movie) =>
  slots.map((slot, index) => ({
    id: movie.id * 100 + index,
    movieId: movie.id,
    ...slot,
  })),
);
