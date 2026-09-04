import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import Home from "./Home";
import { mockMatchMedia } from "../../../tests/mockMatchMedia";

mockMatchMedia();

describe("Home component", () => {
  it("renders Home component", () => {
    const { container } = render(
      <MemoryRouter>
        <Home />
      </MemoryRouter>,
    );

    expect(container).toMatchSnapshot();
  });
});
