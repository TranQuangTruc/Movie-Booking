export interface Movie {
  id: number;
  title: string;
  genre: string;
  duration: number;
  posterUrl: string;
  description: string;
}

export interface Showtime {
  id: number;
  movieId: number;
  time: string;
  room: string;
  price: number;
}
