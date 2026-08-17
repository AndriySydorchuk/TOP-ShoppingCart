import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import ShopHero from "../components/ShopHero/ShopHero";

describe("ShopHero component", () => {
  it("renders ShopHero content", () => {
    const { container } = render(
      <MemoryRouter>
        <ShopHero />
      </MemoryRouter>,
    );

    expect(container).toMatchSnapshot();
  });
});
