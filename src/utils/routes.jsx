import Root from "../components/Root";
import App from "../components/App/App";
import Home from "../components/Home/Home";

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
        ],
      },
    ],
  },
];
