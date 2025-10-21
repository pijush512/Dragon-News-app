import { createBrowserRouter } from "react-router";
import HomeLayout from "../LayOuts/HomeLayout";
import Home from "../Page/Home";
import CategoryNews from "../Page/CategoryNews";
import Login from "../Page/Login";
import Register from "../Page/Register";
import AuthLayout from "../LayOuts/AuthLayout/AuthLayout";
import PrivateRoute from "../Provider/PrivateRoute";
import NewsDetails from "../Page/NewsDetails";
import Loading from "../Page/Loading";


const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <HomeLayout></HomeLayout>,
      children: [
        {
          path: '/',
          Component: Home
        },
        {
          path: '/category/:id',
          Component: CategoryNews,
          loader: () => fetch("/public/news.json"),
          hydrateFallbackElement: <Loading></Loading>
        },
      ]
    },
    {
      path: "/auth",
      element: <AuthLayout></AuthLayout>,
      children: [
        {
          path: "/auth/login",
          Component: Login,
        },
        {
          path: "/auth/register",
          Component: Register,
        }
      ]
    },
    {
      path: "/news-details/:id",
      element: (
        < PrivateRoute >
          <NewsDetails></NewsDetails>
        </PrivateRoute >
      ),
      loader: () => fetch("/news.json"),
      hydrateFallbackElement: <Loading></Loading>
    },
    {
      path: "/*",
      element: <h2>Error404</h2>
    },

  ]
)
export default router;