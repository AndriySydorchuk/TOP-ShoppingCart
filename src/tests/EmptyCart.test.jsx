import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter, createMemoryRouter, RouterProvider } from "react-router";
import userEvent from "@testing-library/user-event";
import EmptyCart from "../components/EmptyCart/EmptyCart";

describe("EmptyCart component", () => {
  it("renders EmptyCart content", () => {
    const { container } = render(
      <MemoryRouter>
        <EmptyCart />
      </MemoryRouter>,
    );

    expect(container).toMatchSnapshot();
  });

  it("redirects to shop page when 'Continue Shopping' link is clicked", async () => {
    const user = userEvent.setup();

    const router = createMemoryRouter(
      [
        {
          path: "/shop",
          element: <h1>Curated Collection</h1>,
        },
        {
          path: "/cart",
          element: <EmptyCart />,
        },
      ],
      { initialEntries: ["/cart"] },
    );
    render(<RouterProvider router={router} />);

    const shopBtn = screen.getByRole("link", { name: "Continue Shopping" });
    await user.click(shopBtn);

    expect(router.state.location.pathname).toBe("/shop");
    expect(
      screen.getByRole("heading", { name: "Curated Collection" }),
    ).toBeInTheDocument();
  });
});
