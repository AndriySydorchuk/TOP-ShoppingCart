import Root from "../components/Root";
import App from "../components/App/App";

export const routes = [
  {
    element: <Root />,
    children: [
      {
        path: "/",
        element: <App />,
      },
    ],
  },
];
