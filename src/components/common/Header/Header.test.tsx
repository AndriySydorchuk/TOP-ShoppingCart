import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import Header from "./Header";
import { Cart } from "../../../types";

describe("Header component test", () => {
  it("renders header content", () => {
    const mockCart: Cart = {
      products: [],
    };

    const { container } = render(
      <MemoryRouter>
        <Header cart={mockCart} />
      </MemoryRouter>,
    );

    expect(container).toMatchSnapshot();
  });

  it("doesn't display cart count when cart is empty", () => {
    const mockCart: Cart = {
      products: [],
    };

    render(
      <MemoryRouter>
        <Header cart={mockCart} />
      </MemoryRouter>,
    );

    expect(
      screen.queryByLabelText("Number of items in cart"),
    ).not.toBeInTheDocument();
  });

  it("displays cart count when cart has products", () => {
    const mockCart: Cart = {
      products: [{ productId: 0, quantity: 1 }, { productId: 1, quantity: 1 }, { productId: 2, quantity: 1 }],
    };

    render(
      <MemoryRouter>
        <Header cart={mockCart} />
      </MemoryRouter>,
    );

    expect(
      screen.getByLabelText("Number of items in cart"),
    ).toBeInTheDocument();
  });
});
