import type { Movie } from "../types/movie";

export const movies: Movie[] = [
  {
    id: 1,
    title: "Đêm Sài Gòn",
    genre: "Tình cảm",
    duration: 110,
    posterUrl: "https://placehold.co/300x450?text=Phim+1",
    description: "Hai người lạ gặp nhau trong một đêm mưa ở thành phố.",
  },
  {
    id: 2,
    title: "Vùng Đất Lạ",
    genre: "Phiêu lưu",
    duration: 125,
    posterUrl: "https://placehold.co/300x450?text=Phim+2",
    description: "Một nhóm bạn lạc vào khu rừng không có trên bản đồ.",
  },
  {
    id: 3,
    title: "Mật Mã Cuối",
    genre: "Hành động",
    duration: 98,
    posterUrl: "https://placehold.co/300x450?text=Phim+3",
    description: "Chuyên gia giải mã chạy đua với thời gian để cứu thành phố.",
  },
  {
    id: 4,
    title: "Nhà Số 13",
    genre: "Kinh dị",
    duration: 102,
    posterUrl: "https://placehold.co/300x450?text=Phim+4",
    description: "Gia đình trẻ chuyển đến căn nhà đã bỏ trống nhiều năm.",
  },
];
