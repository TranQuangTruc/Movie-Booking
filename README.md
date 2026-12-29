# MovieBooking

Website đặt vé xem phim, xây dựng bằng React, TypeScript, Vite và Supabase.

**Demo:** https://movie-booking-gun.vercel.app/

## Tính năng

- [x] Danh sách phim đang chiếu
- [x] Chi tiết phim và suất chiếu
- [ ] Chọn ghế
- [ ] Thanh toán
- [ ] Đăng nhập

## Công nghệ

- React + TypeScript (Vite)
- React Router
- CSS Modules
- Supabase (cơ sở dữ liệu)
- Vercel (triển khai)

## Chạy dự án

Yêu cầu Node.js 20.19+ hoặc 22.12+.

```bash
git clone https://github.com/<username>/movie-booking.git
cd movie-booking
npm install
```

Tạo file `.env.local` ở thư mục gốc:

```dotenv
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<publishable-key>
```

Khởi động:

```bash
npm run dev
```

Mở http://localhost:5173.

## Cơ sở dữ liệu

Chạy trong SQL Editor của Supabase:

```sql
create table movies (
  id bigint generated always as identity primary key,
  title text not null,
  genre text not null,
  duration int not null,
  poster_url text not null,
  description text not null
);

create table showtimes (
  id bigint generated always as identity primary key,
  movie_id bigint not null references movies(id) on delete cascade,
  time text not null,
  room text not null,
  price int not null
);

alter table movies enable row level security;
alter table showtimes enable row level security;

create policy "public read movies" on movies for select using (true);
create policy "public read showtimes" on showtimes for select using (true);

grant select on movies, showtimes to anon, authenticated;
```

## Cấu trúc thư mục

```
src/
├── assets/       # ảnh, icon
├── components/   # component dùng chung
├── layouts/      # bố cục trang
├── pages/        # các trang
├── routes/       # cấu hình route
├── services/     # truy vấn Supabase
├── types/        # kiểu dữ liệu
├── utils/        # hàm tiện ích
└── styles/       # biến CSS và style chung
```

## Triển khai

Vercel tự deploy mỗi khi push lên nhánh `main`. Cần khai báo hai biến môi trường ở trên trong **Settings → Environment Variables**. File `vercel.json` giúp tải lại trang con không bị lỗi 404.
