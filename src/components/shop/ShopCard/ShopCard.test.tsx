import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import ShopCard from "./ShopCard";
import userEvent from "@testing-library/user-event";
import { Cart, Product } from "../../../types";

describe("ShopCard component", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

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

  it("renders ShopCard content", () => {
    //cart, setCart, product
    const cart: Cart = { products: [{ productId: 0, quantity: 1 }] };
    const setCart = vi.fn();

    const { container } = render(
      <MemoryRouter>
        <ShopCard cart={cart} setCart={setCart} product={product} />
      </MemoryRouter>,
    );

    expect(container).toMatchSnapshot();
  });

  it("renders 'Add to Cart' btn when product is not in cart", () => {
    const cart: Cart = { products: [] };
    const setCart = vi.fn();

    render(
      <MemoryRouter>
        <ShopCard cart={cart} setCart={setCart} product={product} />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("button", { name: "Add to Cart" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Remove from Cart" }),
    ).not.toBeInTheDocument();
  });

  it("adds product to the cart on 'Add to Cart' btn click", async () => {
    const user = userEvent.setup();

    const cart: Cart = { products: [] };
    const setCart = vi.fn();
    setCart.mockImplementation((newCart) => {
      Object.assign(cart, newCart);
    });

    render(
      <MemoryRouter>
        <ShopCard cart={cart} setCart={setCart} product={product} />
      </MemoryRouter>,
    );

    const addBtn = screen.getByRole("button", { name: "Add to Cart" });

    await user.click(addBtn);

    expect(cart.products.length).not.toBe(0);
    expect(cart.products[0]).toEqual({ productId: 0, quantity: 1 });
  });

  it("renders 'Remove from Cart' btn when product is already in cart", () => {
    const cart: Cart = {
      products: [
        {
          productId: 0,
          quantity: 1,
        },
      ],
    };
    const setCart = vi.fn();

    render(
      <MemoryRouter>
        <ShopCard cart={cart} setCart={setCart} product={product} />
      </MemoryRouter>,
    );

    expect(
      screen.getByRole("button", { name: "Remove from Cart" }),
    ).toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "Add to Cart" }),
    ).not.toBeInTheDocument();
  });

  it("removes product from cart on 'Remove from Cart' btn click", async () => {
    const user = userEvent.setup();

    const cart: Cart = {
      products: [
        {
          productId: 0,
          quantity: 1,
        },
      ],
    };
    const setCart = vi.fn((newCart) => Object.assign(cart, newCart));

    render(
      <MemoryRouter>
        <ShopCard cart={cart} setCart={setCart} product={product} />
      </MemoryRouter>,
    );

    const removeBtn = screen.getByRole("button", { name: "Remove from Cart" });

    await user.click(removeBtn);

    expect(cart.products.length).toBe(0);
    expect(cart.products[0]).toBeUndefined();
  });
});
