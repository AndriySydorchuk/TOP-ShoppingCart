import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import Footer from "../components/Footer/Footer";

describe("Footer component", () => {
  it("renders Footer component", () => {
    const mockCart = { products: [] };

    const { container } = render(
      <MemoryRouter>
        <Footer cart={mockCart} />
      </MemoryRouter>,
    );

    expect(container).toMatchSnapshot();
  });
});
