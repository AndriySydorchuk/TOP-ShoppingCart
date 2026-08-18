import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import userEvent from "@testing-library/user-event";
import CartCard from "../components/CartCard/CartCard";

describe("CartCard component", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  const cart = { products: [{ productId: 0, quantity: 1 }] };
  const setCart = vi.fn();
  const product = {
    id: 0,
    title: "string",
    price: 0.1,
    description: "string",
    category: "string",
    image: "https://picsum.photos/200",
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
