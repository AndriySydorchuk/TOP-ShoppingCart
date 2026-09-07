import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider, Outlet } from "react-router";
import Cart from "./Cart";
import { Cart as CartType, CartContextType } from "../../../types";

vi.mock("../CartContent/CartContent", () => ({
  default: vi.fn(({ cart }: { cart: CartType }) => (
    <div data-testid="cart-content">
      CartContent with {cart.products.length} items
    </div>
  )),
}));

describe("Cart component", () => {
  const renderCartWithContext = (contextValue: CartContextType) => {
    const router = createMemoryRouter([
      {
        path: "/",
        element: <Outlet context={contextValue} />,
        children: [
          {
            index: true,
            element: <Cart />,
          },
        ],
      },
    ]);

    return render(<RouterProvider router={router} />);
  };

  it("renders 'Your Cart' title regardless of cart state", () => {
    const mockCart: CartType = { products: [] };
    const mockSetCart = vi.fn();

    renderCartWithContext([mockCart, mockSetCart]);

    expect(
      screen.getByRole("heading", { name: "Your Cart" }),
    ).toBeInTheDocument();
  });

  it("displays '0 items' and renders EmptyCart when cart has no products", () => {
    const mockCart: CartType = { products: [] };
    const mockSetCart = vi.fn();

    renderCartWithContext([mockCart, mockSetCart]);

    expect(screen.getByText("0 items")).toBeInTheDocument();
    expect(screen.getByText("Your cart is empty")).toBeInTheDocument();
    expect(screen.queryByTestId("cart-content")).not.toBeInTheDocument();
  });

  it("displays correct item count and renders CartContent when cart has products", () => {
    const mockCart: CartType = {
      products: [
        { productId: 1, quantity: 2 },
        { productId: 2, quantity: 1 },
      ],
    };
    const mockSetCart = vi.fn();

    renderCartWithContext([mockCart, mockSetCart]);

    expect(screen.getByText("2 items")).toBeInTheDocument();
    expect(screen.getByTestId("cart-content")).toBeInTheDocument();
    expect(screen.queryByText("Your cart is empty")).not.toBeInTheDocument();
  });
});
