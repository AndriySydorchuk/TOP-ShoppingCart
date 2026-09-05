import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import userEvent from "@testing-library/user-event";
import CartCard from "./CartCard";
import { Cart, Product } from "../../../types";

describe("CartCard component", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  const cart: Cart = { products: [{ productId: 0, quantity: 1 }] };
  const setCart = vi.fn();
  const product: Product = {
    id: 0,
    title: "Test Title",
    price: 0.1,
    description: "Test Description",
    category: "electronics",
    image: "https://picsum.photos/200",
    rating: {
      rate: 0,
      count: 1,
    }
  };

  it("renders CartCard content", () => {
    const { container } = render(
      <MemoryRouter>
        <CartCard cart={cart} setCart={setCart} product={product} />
      </MemoryRouter>,
    );

    expect(container).toMatchSnapshot();
  });

  it("removes product from cart when 'Remove' button is clicked", async () => {
    const user = userEvent.setup();

    render(
      <MemoryRouter>
        <CartCard cart={cart} setCart={setCart} product={product} />
      </MemoryRouter>,
    );

    const removeBtn = screen.getByRole("button", { name: "Remove" });

    await user.click(removeBtn);

    expect(setCart).toHaveBeenCalledWith({ products: [] });
  });
});
