import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, waitFor, act } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import CartContent from "./CartContent";
import { Cart, Product } from "../../../types";
import { apiWrapper } from "../../../utils/apiWrapper";

vi.mock("../../../utils/apiWrapper", () => ({
  apiWrapper: vi.fn(),
}));

const mockApiWrapper = vi.mocked(apiWrapper);

describe("CartContent component", () => {
  const mockSetCart = vi.fn();

  const mockProduct1: Product = {
    id: 1,
    title: "Product 1",
    price: 10.99,
    description: "Description 1",
    category: "electronics",
    image: "https://example.com/1.jpg",
    rating: { rate: 4.5, count: 10 },
  };

  const mockProduct2: Product = {
    id: 2,
    title: "Product 2",
    price: 25.0,
    description: "Description 2",
    category: "jewelery",
    image: "https://example.com/2.jpg",
    rating: { rate: 4.0, count: 5 },
  };

  afterEach(() => {
    vi.resetAllMocks();
  });

  it("displays loading state initially while fetching products", async () => {
    let resolvePromise!: (value: Product) => void;
    mockApiWrapper.mockImplementation(
      () =>
        new Promise<Product>((resolve) => {
          resolvePromise = resolve;
        }),
    );

    const cart: Cart = { products: [{ productId: 1, quantity: 1 }] };

    render(
      <MemoryRouter>
        <CartContent cart={cart} setCart={mockSetCart} />
      </MemoryRouter>,
    );

    expect(screen.getByText("Loading...")).toBeInTheDocument();

    await act(async () => {
      resolvePromise(mockProduct1);
    });
  });

  it("renders product cards and summary upon successful fetch", async () => {
    mockApiWrapper.mockImplementation(async (url: string) => {
      if (url.includes("/1")) return mockProduct1;
      if (url.includes("/2")) return mockProduct2;
      throw new Error("Unknown URL");
    });

    const cart: Cart = {
      products: [
        { productId: 1, quantity: 2 },
        { productId: 2, quantity: 1 },
      ],
    };

    render(
      <MemoryRouter>
        <CartContent cart={cart} setCart={mockSetCart} />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
    });

    expect(screen.getByText("Product 1")).toBeInTheDocument();
    expect(screen.getByText("Product 2")).toBeInTheDocument();
    expect(
      screen.getByRole("heading", { name: "Cart Summary" }),
    ).toBeInTheDocument();
  });

  it("renders error message when API call fails", async () => {
    mockApiWrapper.mockRejectedValue(new Error("Network error"));

    const cart: Cart = { products: [{ productId: 1, quantity: 1 }] };

    render(
      <MemoryRouter>
        <CartContent cart={cart} setCart={mockSetCart} />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
    });

    expect(screen.getByText("Network error")).toBeInTheDocument();
  });

  it("handles non-Error instance exceptions gracefully", async () => {
    mockApiWrapper.mockRejectedValue("String error message");

    const cart: Cart = { products: [{ productId: 1, quantity: 1 }] };

    render(
      <MemoryRouter>
        <CartContent cart={cart} setCart={mockSetCart} />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
    });

    expect(screen.getByText("String error message")).toBeInTheDocument();
  });

  it("renders empty cards list when cart has no products", async () => {
    mockApiWrapper.mockResolvedValue({} as Product);

    const cart: Cart = { products: [] };

    render(
      <MemoryRouter>
        <CartContent cart={cart} setCart={mockSetCart} />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(screen.queryByText("Loading...")).not.toBeInTheDocument();
    });

    expect(screen.queryByText("Product 1")).not.toBeInTheDocument();
  });

  it("re-fetches products when cart products prop changes", async () => {
    mockApiWrapper.mockResolvedValue(mockProduct1);

    const initialCart: Cart = { products: [{ productId: 1, quantity: 1 }] };

    const { rerender } = render(
      <MemoryRouter>
        <CartContent cart={initialCart} setCart={mockSetCart} />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(mockApiWrapper).toHaveBeenCalledWith(
        "https://fakestoreapi.com/products/1",
      );
    });

    mockApiWrapper.mockResolvedValue(mockProduct2);
    const updatedCart: Cart = { products: [{ productId: 2, quantity: 1 }] };

    rerender(
      <MemoryRouter>
        <CartContent cart={updatedCart} setCart={mockSetCart} />
      </MemoryRouter>,
    );

    await waitFor(() => {
      expect(mockApiWrapper).toHaveBeenCalledWith(
        "https://fakestoreapi.com/products/2",
      );
    });
  });
});
