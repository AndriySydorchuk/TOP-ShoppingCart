import { describe, it, expect } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { useState } from "react";
import userEvent from "@testing-library/user-event";
import CartSummary from "../components/CartSummary/CartSummary";

function getMockProps(overrides) {
  return {
    cart: {
      id: 0,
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
        title: "string",
        price: 0.1,
        description: "string",
        category: "string",
        image: "https://picsum.photos/200",
      },
    ],
    ...overrides,
  };
}

function CartSummaryHarness(initialProps) {
  const [cart, setCart] = useState(initialProps.cart);

  function updateCart(isDecrement = false) {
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
        id: 0,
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
    screen.debug();

    const total = screen.getByTestId("totalValue");
    expect(total.textContent).toBe("$0.20");

    const decrementBtn = screen.getByRole("button", {
      name: "Decrease product quantity",
    });

    await user.click(decrementBtn);

    expect(total.textContent).toBe("$0.10");
  });
});
