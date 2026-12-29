import { Link, useParams } from "react-router-dom";

export default function MovieDetail() {
  const { id } = useParams();

  return (
    <>
      <h1>Chi tiết phim {id}</h1>
      <Link to={`/movies/${id}/seats`}>Đặt vé</Link>
    </>
  );
}
