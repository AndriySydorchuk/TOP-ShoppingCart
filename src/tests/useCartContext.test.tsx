import { describe, it, expect, vi } from "vitest";
import { renderHook, act } from "@testing-library/react";
import { createMemoryRouter, RouterProvider, Outlet } from "react-router";
import { useCartContext } from "../hooks/useCartContext";
import { Cart, CartContextType } from "../types";

describe("useCartContext", () => {
  const createWrapper = (contextValue: CartContextType) => {
    return ({ children }: { children: React.ReactNode }) => {
      const router = createMemoryRouter([
        {
          path: "/",
          element: <Outlet context={contextValue} />,
          children: [
            {
              index: true,
              element: <>{children}</>,
            },
          ],
        },
      ]);

      return <RouterProvider router={router} />;
    };
  };

  it("returns the cart state and setter function when rendered within Outlet context", () => {
    const mockCart: Cart = {
      products: [{ productId: 101, quantity: 2 }],
    };
    const mockSetCart = vi.fn();

    const { result } = renderHook(() => useCartContext(), {
      wrapper: createWrapper([mockCart, mockSetCart]),
    });

    const [cart, setCart] = result.current;

    expect(cart).toEqual(mockCart);
    expect(cart.products).toHaveLength(1);
    expect(cart.products[0]).toEqual({ productId: 101, quantity: 2 });
    expect(setCart).toBe(mockSetCart);
  });

  it("allows triggering state updates via the returned setCart function", () => {
    const mockCart: Cart = { products: [] };
    const mockSetCart = vi.fn();

    const { result } = renderHook(() => useCartContext(), {
      wrapper: createWrapper([mockCart, mockSetCart]),
    });

    const [, setCart] = result.current;

    const newCartState: Cart = {
      products: [{ productId: 202, quantity: 1 }],
    };

    act(() => {
      setCart(newCartState);
    });

    expect(mockSetCart).toHaveBeenCalledTimes(1);
    expect(mockSetCart).toHaveBeenCalledWith(newCartState);
  });

  it("supports functional state updates via setCart", () => {
    const mockCart: Cart = { products: [{ productId: 1, quantity: 1 }] };
    const mockSetCart = vi.fn();

    const { result } = renderHook(() => useCartContext(), {
      wrapper: createWrapper([mockCart, mockSetCart]),
    });

    const [, setCart] = result.current;

    const updater = (prev: Cart): Cart => ({
      products: [...prev.products, { productId: 2, quantity: 3 }],
    });

    act(() => {
      setCart(updater);
    });

    expect(mockSetCart).toHaveBeenCalledTimes(1);
    expect(mockSetCart).toHaveBeenCalledWith(updater);
  });

  it("returns null when rendered outside of React Router Outlet context", () => {
    const { result } = renderHook(() => useCartContext());

    expect(result.current).toBeNull();
  });
});
