import { describe, it, expect, vi } from "vitest";
import { render, screen, within } from "@testing-library/react";
import { createMemoryRouter, RouterProvider } from "react-router";
import { routes } from "../utils/routes";
import userEvent from "@testing-library/user-event";

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

describe("routing test", () => {
  it("starting at the home page redirects to the shop page by shop nav link click", async () => {
    const user = userEvent.setup();

    const router = createMemoryRouter(routes);
    render(<RouterProvider router={router} />);

    const header = screen.getByRole("banner");
    const shopLink = within(header).getAllByRole("link", { name: /shop/i })[1];

    const homeTitle = screen.getByRole("heading", {
      name: /elevate your everyday/i,
    });

    expect(router.state.location.pathname).toBe("/");
    expect(homeTitle).toBeInTheDocument();

    await user.click(shopLink);

    const shopTitle = screen.getByRole("heading", {
      name: /curated collection/i,
    });

    expect(router.state.location.pathname).not.toBe("/");
    expect(router.state.location.pathname).toContain("shop");
    expect(homeTitle).not.toBeInTheDocument();
    expect(shopTitle).toBeInTheDocument();
  });

  it("starting at the home page redirects to the cart page by cart nav link click", async () => {
    const user = userEvent.setup();

    const router = createMemoryRouter(routes);
    render(<RouterProvider router={router} />);

    const homeTitle = screen.getByRole("heading", {
      name: /elevate your everyday/i,
    });

    expect(router.state.location.pathname).toBe("/");
    expect(homeTitle).toBeInTheDocument();

    const header = screen.getByRole("banner");
    const cartLink = within(header).getByRole("link", { name: /cart/i });

    await user.click(cartLink);

    const cartTitle = screen.getByRole("heading", { name: /^your cart$/i });

    expect(router.state.location.pathname).not.toBe("/");
    expect(router.state.location.pathname).toContain("cart");
    expect(homeTitle).not.toBeInTheDocument();
    expect(cartTitle).toBeInTheDocument();
  });

  it("starting at the shop page redirects to the home page by home nav link click", async () => {
    const user = userEvent.setup();

    const router = createMemoryRouter(routes, {
      initialEntries: ["/shop?category=all"],
    });
    render(<RouterProvider router={router} />);

    const shopTitle = screen.getByRole("heading", {
      name: /curated collection/i,
    });

    expect(router.state.location.pathname).toContain("shop");
    expect(shopTitle).toBeInTheDocument();

    const header = screen.getByRole("banner");
    const homeLink = within(header).getAllByRole("link", { name: /home/i })[1];

    await user.click(homeLink);

    const homeTitle = screen.getByRole("heading", {
      name: /elevate your everyday/i,
    });

    expect(router.state.location.pathname).not.toContain("shop");
    expect(router.state.location.pathname).toBe("/");
    expect(shopTitle).not.toBeInTheDocument();
    expect(homeTitle).toBeInTheDocument();
  });

  it("starting at the cart page redirects to the home page by home nav link click", async () => {
    const user = userEvent.setup();

    const router = createMemoryRouter(routes, { initialEntries: ["/cart"] });
    render(<RouterProvider router={router} />);

    const cartTitle = screen.getByRole("heading", { name: /^your cart$/i });

    expect(router.state.location.pathname).toBe("/cart");
    expect(cartTitle).toBeInTheDocument();

    const header = screen.getByRole("banner");
    const homeLink = within(header).getAllByRole("link", {
      name: /home/i,
    })[1];

    await user.click(homeLink);

    const homeTitle = screen.getByRole("heading", {
      name: /elevate your everyday/i,
    });

    expect(router.state.location.pathname).not.toBe("/cart");
    expect(router.state.location.pathname).toBe("/");
    expect(cartTitle).not.toBeInTheDocument();
    expect(homeTitle).toBeInTheDocument();
  });

  it("starting at the shop page redirects to the cart page by cart nav link click", async () => {
    const user = userEvent.setup();

    const router = createMemoryRouter(routes, {
      initialEntries: ["/shop?category=all"],
    });
    render(<RouterProvider router={router} />);

    const shopTitle = screen.getByRole("heading", {
      name: /curated collection/i,
    });

    expect(router.state.location.pathname).toContain("/shop");
    expect(shopTitle).toBeInTheDocument();

    const header = screen.getByRole("banner");
    const cartLink = within(header).getByRole("link", { name: /cart/i });

    await user.click(cartLink);

    const cartTitle = screen.getByRole("heading", { name: /^your cart$/i });

    expect(router.state.location.pathname).not.toContain("/shop");
    expect(router.state.location.pathname).toContain("/cart");
    expect(shopTitle).not.toBeInTheDocument();
    expect(cartTitle).toBeInTheDocument();
  });

  it("starting at the cart page redirects to the shop page by shop nav link click", async () => {
    const user = userEvent.setup();

    const router = createMemoryRouter(routes, { initialEntries: ["/cart"] });
    render(<RouterProvider router={router} />);

    const cartTitle = screen.getByRole("heading", { name: /^your cart$/i });

    expect(router.state.location.pathname).toContain("/cart");
    expect(cartTitle).toBeInTheDocument();

    const header = screen.getByRole("banner");
    const shopLink = within(header).getAllByRole("link", { name: /shop/i })[1];

    await user.click(shopLink);

    const shopTitle = screen.getByRole("heading", {
      name: /curated collection/i,
    });

    expect(router.state.location.pathname).not.toContain("/cart");
    expect(router.state.location.pathname).toContain("/shop");
    expect(cartTitle).not.toBeInTheDocument();
    expect(shopTitle).toBeInTheDocument();
  });

  it("renders an error page on invalid route", () => {
    const router = createMemoryRouter(routes, {
      initialEntries: ["/invalid-route-example"],
    });
    render(<RouterProvider router={router} />);

    const errorTitle = screen.getByRole("heading", { name: /page not found/i });

    expect(errorTitle).toBeInTheDocument();
  });

  it("redirects to the home page on return home link click, while on the error page", async () => {
    const user = userEvent.setup();

    const router = createMemoryRouter(routes, {
      initialEntries: ["invalid-route-example"],
    });
    render(<RouterProvider router={router} />);

    const errorTitle = screen.getByRole("heading", { name: /page not found/i });

    expect(router.state.location.pathname).not.toContain("/");
    expect(errorTitle).toBeInTheDocument();

    const returnHomeLink = screen.getByRole("link", {
      name: /return to home/i,
    });

    await user.click(returnHomeLink);

    const homeTitle = screen.getByRole("heading", {
      name: /elevate your everyday/i,
    });

    expect(router.state.location.pathname).toContain("/");
    expect(errorTitle).not.toBeInTheDocument();
    expect(homeTitle).toBeInTheDocument();
  });

  it("redirects to the shop page on shopping link click, while on the error page", async () => {
    const user = userEvent.setup();

    const router = createMemoryRouter(routes, {
      initialEntries: ["invalid-route-example"],
    });
    render(<RouterProvider router={router} />);

    const errorTitle = screen.getByRole("heading", { name: /page not found/i });

    expect(errorTitle).toBeInTheDocument();

    const shoppingLink = screen.getByRole("link", {
      name: /continue shopping/i,
    });

    await user.click(shoppingLink);

    const shopTitle = screen.getByRole("heading", {
      name: /curated collection/i,
    });

    expect(router.state.location.pathname).toContain("/shop");
    expect(errorTitle).not.toBeInTheDocument();
    expect(shopTitle).toBeInTheDocument();
  });
});
