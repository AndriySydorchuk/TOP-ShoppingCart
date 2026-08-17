import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, createMemoryRouter, RouterProvider } from "react-router";
import userEvent from "@testing-library/user-event";
import HomeHero from "../components/HomeHero/HomeHero";

describe("HomeHero component", () => {
  it("renders HomeHero component", () => {
    const { container } = render(
      <MemoryRouter>
        <HomeHero />
      </MemoryRouter>,
    );

    expect(container).toMatchSnapshot();
  });

  it("redirects to the shop page on Shop Now link click", async () => {
    const user = userEvent.setup();

    const router = createMemoryRouter([
      {
        path: "/",
        element: <HomeHero />,
      },
      {
        path: "/shop",
        element: <h1>Curated Collection</h1>,
      },
    ]);
    render(<RouterProvider router={router} />);

    const homeTitle = screen.getByRole("heading", {
      name: /elevate your everyday/i,
    });
    const shopLink = screen.getByRole("link", { name: /shop now/i });

    expect(homeTitle).toBeInTheDocument();

    await user.click(shopLink);

    const shopTitle = screen.getByRole("heading", {
      name: /curated collection/i,
    });

    expect(router.state.location.pathname).toBe("/shop");
    expect(shopTitle).toBeInTheDocument();
  });
});
