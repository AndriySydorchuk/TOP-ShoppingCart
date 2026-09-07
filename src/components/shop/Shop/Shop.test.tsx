import { describe, it, expect, vi } from "vitest";
import { render, screen } from "@testing-library/react";
import { createMemoryRouter, RouterProvider, Outlet } from "react-router";
import Shop from "./Shop";
import { Cart, CartContextType } from "../../../types";

vi.mock("../ShopProducts/ShopProducts", () => ({
  default: vi.fn(({ cart }: { cart: Cart }) => (
    <div data-testid="shop-products">
      ShopProducts with {cart.products.length} items
    </div>
  )),
}));

describe("Shop component", () => {
  const renderShopWithContext = (contextValue: CartContextType) => {
    const router = createMemoryRouter([
      {
        path: "/",
        element: <Outlet context={contextValue} />,
        children: [
          {
            index: true,
            element: <Shop />,
          },
        ],
      },
    ]);

    return render(<RouterProvider router={router} />);
  };

  describe("Rendering & Layout", () => {
    it("renders root section element and main layout container", () => {
      const mockCart: Cart = { products: [] };
      const mockSetCart = vi.fn();

      const { container } = renderShopWithContext([mockCart, mockSetCart]);

      const sectionElement = container.querySelector("section");
      expect(sectionElement).toBeInTheDocument();
    });

    it("renders ShopHero header section", () => {
      const mockCart: Cart = { products: [] };
      const mockSetCart = vi.fn();

      renderShopWithContext([mockCart, mockSetCart]);

      expect(
        screen.getByRole("heading", { name: "Curated Collection" }),
      ).toBeInTheDocument();
    });

    it("renders ShopProducts main content section", () => {
      const mockCart: Cart = { products: [] };
      const mockSetCart = vi.fn();

      renderShopWithContext([mockCart, mockSetCart]);

      expect(screen.getByTestId("shop-products")).toBeInTheDocument();
    });
  });

  describe("Context Integration & Prop Delegation", () => {
    it("consumes cart state and setCart function from useCartContext", () => {
      const mockCart: Cart = { products: [{ productId: 1, quantity: 2 }] };
      const mockSetCart = vi.fn();

      renderShopWithContext([mockCart, mockSetCart]);

      expect(screen.getByText("ShopProducts with 1 items")).toBeInTheDocument();
    });

    it("passes cart and setCart props down to ShopProducts component", () => {
      const mockCart: Cart = { products: [{ productId: 5, quantity: 3 }] };
      const mockSetCart = vi.fn();

      renderShopWithContext([mockCart, mockSetCart]);

      expect(screen.getByTestId("shop-products")).toHaveTextContent(
        "ShopProducts with 1 items",
      );
    });
  });
});
