import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import Header from "../components/Header/Header";

describe("Header component test", () => {
  it("rendes header content", () => {
    const mockCart = {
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
    const mockCart = {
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
    const mockCart = {
      products: [{}, {}, {}],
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
