import { Link } from "react-router-dom";

export default function Home() {
  return (
    <>
      <h1>Phim đang chiếu</h1>
      <Link to="/movies/1">Xem phim số 1</Link>
    </>
  );
}
