import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, RouterProvider, createMemoryRouter } from "react-router";
import Categories from "../components/Categories/Categories";

describe("Categories component", () => {
  it("renders categories component", () => {
    const { container } = render(
      <MemoryRouter>
        <Categories />
      </MemoryRouter>,
    );

    expect(container).toMatchSnapshot();
  });

  it("redirects to the shop with electronics category search on category card click", async () => {
    const user = userEvent.setup();

    const router = createMemoryRouter(
      [
        {
          path: "/",
          element: <Categories />,
        },
        {
          path: "/shop",
          element: <h1>Curated collection</h1>,
        },
      ],
      { initialEntries: ["/"] },
    );
    render(<RouterProvider router={router} />);

    const categoriesTitle = await screen.findByRole("heading", {
      name: "Featured Categories",
    });

    expect(router.state.location.pathname).toBe("/");
    expect(categoriesTitle).toBeInTheDocument();

    const electronicsLink = screen.getByRole("link", {
      name: /\belectronics\b/i,
    });

    await user.click(electronicsLink);

    const shopTitle = screen.getByRole("heading", {
      name: "Curated collection",
    });

    expect(categoriesTitle).not.toBeInTheDocument();
    expect(shopTitle).toBeInTheDocument();
    expect(router.state.location.pathname).toBe("/shop");
    expect(router.state.location.search).toBe("?category=electronics");
    expect(router.state.location.pathname).not.toBe("/");
  });

  it("redirects to the shop page with search params category=jewelery on jewelery link click", async () => {
    const user = userEvent.setup();

    const router = createMemoryRouter([
      {
        path: "/",
        element: <Categories />,
      },
      {
        path: "/shop",
        element: <h1>Curated Collection</h1>,
      },
    ]);
    render(<RouterProvider router={router} />);

    const jewerelyLink = await screen.findByRole("link", {
      name: /\bjewelery\b/i,
    });

    await user.click(jewerelyLink);

    expect(router.state.location.pathname).toBe("/shop");
    expect(router.state.location.search).toBe("?category=jewelery");
    expect(jewerelyLink).not.toBeInTheDocument();
  });

  it("redirects to the shop page with search params category=men's clothing on corresponding link click", async () => {
    const user = userEvent.setup();

    const router = createMemoryRouter([
      {
        path: "/",
        element: <Categories />,
      },
      {
        path: "/shop",
        element: <h1>Curated Collection</h1>,
      },
    ]);
    render(<RouterProvider router={router} />);

    const mensClothingLink = await screen.findByRole("link", {
      name: /\bmen's clothing\b/i,
    });

    await user.click(mensClothingLink);

    expect(router.state.location.pathname).not.toBe("/");
    expect(router.state.location.pathname).toBe("/shop");
    expect(router.state.location.search).toContain("?category=men");
  });

  it("redirects to the shop page with the search param category=women't clothing on corresponding link click", async () => {
    const user = userEvent.setup();

    const router = createMemoryRouter([
      {
        path: "/",
        element: <Categories />,
      },
      {
        path: "/shop",
        element: <h1>Curated Collection</h1>,
      },
    ]);
    render(<RouterProvider router={router} />);

    const womensClothingLink = await screen.findByRole("link", {
      name: /\bwomen's clothing\b/i,
    });

    await user.click(womensClothingLink);

    expect(router.state.location.pathname).not.toBe("/");
    expect(router.state.location.pathname).toBe("/shop");
    expect(router.state.location.search).toContain("?category=women");
  });

  it("redirects to the shop page with the search param category=all on view all link click", async () => {
    const user = userEvent.setup();

    const router = createMemoryRouter([
      {
        path: "/",
        element: <Categories />,
      },
      {
        path: "/shop",
        element: <h1>Curated Collection</h1>,
      },
    ]);
    render(<RouterProvider router={router} />);

    const viewAllLink = await screen.findByRole("link", { name: "View All" });

    await user.click(viewAllLink);

    expect(router.state.location.pathname).not.toBe("/");
    expect(router.state.location.pathname).toBe("/shop");
    expect(router.state.location.search).toBe("?category=all");
  });
});
