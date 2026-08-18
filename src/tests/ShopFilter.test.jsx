import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, RouterProvider, createMemoryRouter } from "react-router";
import ShopFilter from "../components/ShopFilter/ShopFilter";
import userEvent from "@testing-library/user-event";

describe("ShopFilter component", () => {
  const router = createMemoryRouter(
    [
      {
        path: "/shop",
        element: <ShopFilter />,
      },
    ],
    { initialEntries: ["/shop"] },
  );

  it("renders ShopFilter content", () => {
    const { container } = render(
      <MemoryRouter>
        <ShopFilter />
      </MemoryRouter>,
    );

    expect(container).toMatchSnapshot();
  });

  it("updates url search category param to 'all' when 'All Products' link is clicked", async () => {
    const user = userEvent.setup();

    render(<RouterProvider router={router} />);

    const allLink = await screen.findByRole("link", { name: "All Products" });
    await user.click(allLink);

    expect(router.state.location.search).toBe("?category=all");
  });

  it("updates url search category param to 'electronics' when 'Electronics' link is clicked", async () => {
    const user = userEvent.setup();

    render(<RouterProvider router={router} />);

    const eLink = await screen.findByRole("link", { name: /electronics/i });
    await user.click(eLink);

    expect(router.state.location.search).toBe("?category=electronics");
  });

  it("updates url search category param to 'jewelery' when 'Jewelery' link is clicked", async () => {
    const user = userEvent.setup();

    render(<RouterProvider router={router} />);

    const jeweleryLink = await screen.findByRole("link", { name: /jewelery/i });
    await user.click(jeweleryLink);

    expect(router.state.location.search).toBe("?category=jewelery");
  });

  it("updates url search category param to 'men's clothing' when 'Men's Clothing' link is clicked", async () => {
    const user = userEvent.setup();

    render(<RouterProvider router={router} />);

    const mLink = await screen.findByRole("link", {
      name: /\bmen's clothing\b/i,
    });
    await user.click(mLink);

    expect(router.state.location.search).toContain("?category=men");
  });

  it("updates url search category param to 'women's clothing' when 'Women's Clothing' link is clicked", async () => {
    const user = userEvent.setup();

    render(<RouterProvider router={router} />);

    const wLink = await screen.findByRole("link", {
      name: /\bwomen's clothing\b/i,
    });
    await user.click(wLink);

    expect(router.state.location.search).toContain("?category=women");
  });
});
