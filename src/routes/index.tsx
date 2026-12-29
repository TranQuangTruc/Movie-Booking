import { createBrowserRouter } from "react-router-dom";
import MainLayout from "../layouts/MainLayout";
import Home from "../pages/Home/Home";
import MovieDetail from "../pages/MovieDetail/MovieDetail";
import SeatSelection from "../pages/SeatSelection/SeatSelection";
import Checkout from "../pages/Checkout/Checkout";
import Login from "../pages/Login/Login";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      { index: true, element: <Home /> },
      { path: "movies/:id", element: <MovieDetail /> },
      { path: "movies/:id/seats", element: <SeatSelection /> },
      { path: "checkout", element: <Checkout /> },
      { path: "login", element: <Login /> },
    ],
  },
]);
