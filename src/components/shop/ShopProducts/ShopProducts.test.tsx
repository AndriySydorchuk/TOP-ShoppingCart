import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen, waitFor, act } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import ShopProducts from "./ShopProducts";
import { Cart, Product } from "../../../types";
import { apiWrapper } from "../../../utils/apiWrapper";

vi.mock("../../../utils/apiWrapper", () => ({
  apiWrapper: vi.fn(),
}));

const mockApiWrapper = vi.mocked(apiWrapper);

describe("ShopProducts component", () => {
  const mockSetCart = vi.fn();
  const mockCart: Cart = { products: [] };

  const mockProduct1: Product = {
    id: 1,
    title: "TV Screen",
    price: 499.99,
    description: "Smart TV",
    category: "electronics",
    image: "https://example.com/tv.jpg",
    rating: { rate: 4.5, count: 100 },
  };

  const mockProduct2: Product = {
    id: 2,
    title: "Gold Ring",
    price: 199.99,
    description: "Shiny Gold Ring",
    category: "jewelery",
    image: "https://example.com/ring.jpg",
    rating: { rate: 4.8, count: 50 },
  };

  const mockProductsList: Product[] = [mockProduct1, mockProduct2];
  const mockCategoriesList = [
    "electronics",
    "jewelery",
    "men's clothing",
    "women's clothing",
  ];

  const renderComponent = (initialCategory = "all") => {
    const router = createMemoryRouter(
      [
        {
          path: "/shop",
          element: <ShopProducts cart={mockCart} setCart={mockSetCart} />,
        },
      ],
      { initialEntries: [`/shop?category=${initialCategory}`] },
    );

    return render(<RouterProvider router={router} />);
  };

  afterEach(() => {
    vi.resetAllMocks();
  });

  describe("Async Data Fetching (useProducts hook)", () => {
    it("displays loading indicator while fetching products from API", async () => {
      let resolvePromise!: (value: Product[]) => void;
      mockApiWrapper.mockImplementation((url: string) => {
        if (url.includes("/categories")) {
          return Promise.resolve(mockCategoriesList);
        }
        return new Promise<Product[]>((resolve) => {
          resolvePromise = resolve;
        });
      });

      renderComponent("all");

      expect(screen.getAllByText("Loading...").length).toBeGreaterThan(0);

      await act(async () => {
        resolvePromise(mockProductsList);
      });
    });

    it("renders error message when product fetching fails", async () => {
      mockApiWrapper.mockImplementation(async (url: string) => {
        if (url.includes("/categories")) return mockCategoriesList;
        throw new Error("Failed to load products");
      });

      renderComponent("all");

      await waitFor(() => {
        expect(
          screen.queryByText("Failed to load products"),
        ).toBeInTheDocument();
      });
    });

    it("handles non-Error instance exceptions gracefully", async () => {
      mockApiWrapper.mockImplementation(async (url: string) => {
        if (url.includes("/categories")) return mockCategoriesList;
        throw "String error payload";
      });

      renderComponent("all");

      await waitFor(() => {
        expect(screen.queryByText("String error payload")).toBeInTheDocument();
      });
    });
  });

  describe("Category Filtering via URL Search Parameters", () => {
    it("renders all products when category query parameter is 'all'", async () => {
      mockApiWrapper.mockImplementation(async (url: string) => {
        if (url.includes("/categories")) return mockCategoriesList;
        return mockProductsList;
      });

      renderComponent("all");

      await waitFor(() => {
        expect(screen.getByText("TV Screen")).toBeInTheDocument();
      });

      expect(screen.getByText("Gold Ring")).toBeInTheDocument();
    });

    it("filters and renders only products matching the active category parameter", async () => {
      mockApiWrapper.mockImplementation(async (url: string) => {
        if (url.includes("/categories")) return mockCategoriesList;
        return mockProductsList;
      });

      renderComponent("electronics");

      await waitFor(() => {
        expect(screen.getByText("TV Screen")).toBeInTheDocument();
      });

      expect(screen.queryByText("Gold Ring")).not.toBeInTheDocument();
    });

    it("renders no product cards when category query parameter matches no products", async () => {
      mockApiWrapper.mockImplementation(async (url: string) => {
        if (url.includes("/categories")) return mockCategoriesList;
        return mockProductsList;
      });

      renderComponent("unknown");

      await waitFor(() => {
        expect(screen.queryByText("TV Screen")).not.toBeInTheDocument();
      });

      expect(screen.queryByText("Gold Ring")).not.toBeInTheDocument();
    });

    it("handles missing category query parameter gracefully", async () => {
      mockApiWrapper.mockImplementation(async (url: string) => {
        if (url.includes("/categories")) return mockCategoriesList;
        return mockProductsList;
      });

      const router = createMemoryRouter(
        [
          {
            path: "/shop",
            element: <ShopProducts cart={mockCart} setCart={mockSetCart} />,
          },
        ],
        { initialEntries: ["/shop"] },
      );

      render(<RouterProvider router={router} />);

      await waitFor(() => {
        expect(screen.queryByText("TV Screen")).not.toBeInTheDocument();
      });
    });
  });

  describe("Child Component Integration & Prop Forwarding", () => {
    it("renders ShopFilter component alongside product grid", async () => {
      mockApiWrapper.mockImplementation(async (url: string) => {
        if (url.includes("/categories")) return mockCategoriesList;
        return mockProductsList;
      });

      renderComponent("all");

      expect(
        screen.getByRole("heading", { name: "Categories" }),
      ).toBeInTheDocument();
    });

    it("passes cart, setCart, and product props correctly to each ShopCard", async () => {
      mockApiWrapper.mockImplementation(async (url: string) => {
        if (url.includes("/categories")) return mockCategoriesList;
        return mockProductsList;
      });

      renderComponent("all");

      await waitFor(() => {
        expect(screen.getByText("TV Screen")).toBeInTheDocument();
      });

      const addToCartButtons = screen.getAllByRole("button", {
        name: /add to cart/i,
      });
      expect(addToCartButtons.length).toBe(2);
    });
  });
});
