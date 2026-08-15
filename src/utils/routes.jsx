import Root from "../components/Root";
import App from "../components/App/App";
import Home from "../components/Home/Home";
import Shop from "../components/Shop/Shop";
import Cart from "../components/Cart/Cart";
import ShopProducts from "../components/ShopProducts/ShopProducts";

export const routes = [
  {
    element: <Root />,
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
            children: [
              {
                path: ":category",
                element: <ShopProducts />,
              },
            ],
          },
          {
            path: "/cart",
            element: <Cart />,
          },
        ],
      },
    ],
  },
];
