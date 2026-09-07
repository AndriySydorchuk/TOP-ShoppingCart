import { describe, it, expect } from "vitest";
import ErrorPage from "./ErrorPage";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";

describe("ErrorPage component", () => {
  function renderErrorPage() {
    render(
      <MemoryRouter>
        <ErrorPage />
      </MemoryRouter>,
    );
  }

  describe("Rendering & Error Copy", () => {
    it("renders the 404 HTTP status code text", () => {
      renderErrorPage();
      expect(screen.getByText("404")).toBeInTheDocument();
    });

    it("renders 'page not found' heading", () => {
      renderErrorPage();
      expect(
        screen.getByRole("heading", { name: /page not found/i }),
      ).toBeInTheDocument();
    });

    it("renders explanatory error description message", () => {
      renderErrorPage();
      expect(screen.getByText(/couldn't find the page/i)).toBeInTheDocument();
    });
  });

  describe("Navigation Actions & Router Links", () => {
    it("renders 'Return to Home' link pointing to root URL '/'", () => {
      renderErrorPage();

      const returnHomeLink = screen.getByRole("link", {
        name: "Return to Home",
      });

      expect(returnHomeLink).toBeInTheDocument();
      expect(returnHomeLink).toHaveAttribute("href", "/");
    });

    it("renders 'Continue Shopping' link pointing to '/shop?category=all'", () => {
      renderErrorPage();

      const continueShoppingLink = screen.getByRole("link", {
        name: "Continue Shopping",
      });

      expect(continueShoppingLink).toBeInTheDocument();
      expect(continueShoppingLink).toHaveAttribute(
        "href",
        "/shop?category=all",
      );
    });
  });

  describe("Footer Subcomponent", () => {
    it("renders Footer component within error page layout", () => {
      renderErrorPage();

      expect(screen.getByRole("contentinfo")).toBeInTheDocument();
    });
  });
});
