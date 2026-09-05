import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { useState } from "react";
import userEvent from "@testing-library/user-event";
import CartSummary from "./CartSummary";
import { Cart, Product } from "../../../types";

function getMockProps(overrides: Partial<CartSummaryHarnessProps> = {}): CartSummaryHarnessProps {
  return {
    cart: {
      products: [
        {
          productId: 0,
          quantity: 1,
        },
      ],
    },
    products: [
      {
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
      },
    ],
    ...overrides,
  };
}

interface CartSummaryHarnessProps {
  cart: Cart;
  products: Product[];
}

function CartSummaryHarness(initialProps: CartSummaryHarnessProps) {
  const [cart, setCart] = useState<Cart>(initialProps.cart);

  function updateCart(isDecrement: boolean = false) {
    const delta = isDecrement ? -1 : 1;

    setCart((prevCart) => ({
      ...prevCart,
      products: prevCart.products.map((p) =>
        p.productId === initialProps.products[0].id
          ? { ...p, quantity: p.quantity + delta }
          : p,
      ),
    }));
  }

  return (
    <>
      <CartSummary {...initialProps} cart={cart} />
      <button onClick={() => updateCart()}>Increase product quantity</button>
      <button onClick={() => updateCart(true)}>
        Decrease product quantity
      </button>
    </>
  );
}

describe("CartSummary component", () => {
  it("renders CartSummary content", () => {
    const mockProps = getMockProps();
    const { container } = render(
      <MemoryRouter>
        <CartSummary {...mockProps} />
      </MemoryRouter>,
    );

    expect(container).toMatchSnapshot();
  });

  it("updates total when product quantity is increased", async () => {
    const user = userEvent.setup();

    const mockProps = getMockProps();
    render(
      <MemoryRouter>
        <CartSummaryHarness {...mockProps} />
      </MemoryRouter>,
    );

    const total = screen.getByTestId("totalValue");
    expect(total.textContent).toBe("$0.10");

    const incrementQuantityBtn = screen.getByRole("button", {
      name: "Increase product quantity",
    });

    await user.click(incrementQuantityBtn);

    expect(total.textContent).toBe("$0.20");
  });

  it("updates total when product quantity is decreased", async () => {
    const user = userEvent.setup();

    const mockProps = getMockProps({
      cart: {
        products: [
          {
            productId: 0,
            quantity: 2,
          },
        ],
      },
    });
    render(
      <MemoryRouter>
        <CartSummaryHarness {...mockProps} />
      </MemoryRouter>,
    );

    const total = screen.getByTestId("totalValue");
    expect(total.textContent).toBe("$0.20");

    const decrementBtn = screen.getByRole("button", {
      name: "Decrease product quantity",
    });

    await user.click(decrementBtn);

    expect(total.textContent).toBe("$0.10");
  });
});
