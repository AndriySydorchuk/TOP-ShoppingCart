import Root from "../components/layout/Root/Root";
import App from "../components/layout/App/App";
import Home from "../components/home/Home/Home";
import Shop from "../components/shop/Shop/Shop";
import Cart from "../components/cart/Cart/Cart";
import ErrorPage from "../components/layout/ErrorPage/ErrorPage";
import { RouteObject } from "react-router";

export const routes = [
  {
    element: <Root />,
    errorElement: <ErrorPage />,
    children: [
      {
        path: "/",
        element: <App />,
        children: [
          {
            index: true,
            element: <Home />,
          },
          {
            path: "/shop",
            element: <Shop />,
          },
          {
            path: "/cart",
            element: <Cart />,
          },
        ],
      },
    ],
  },
] satisfies RouteObject[];
