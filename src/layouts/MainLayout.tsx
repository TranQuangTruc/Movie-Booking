import { Link, NavLink, Outlet } from "react-router-dom";
import styles from "./MainLayout.module.css";

export default function MainLayout() {
  return (
    <div className={styles.wrapper}>
      <header className={styles.header}>
        <Link to="/" className={styles.logo}>
          MovieBooking
        </Link>
        <nav className={styles.nav}>
          <NavLink to="/">Trang chủ</NavLink>
          <NavLink to="/login">Đăng nhập</NavLink>
        </nav>
      </header>

      <main className={styles.main}>
        <Outlet />
      </main>

      <footer className={styles.footer}>© 2027 MovieBooking</footer>
    </div>
  );
}
