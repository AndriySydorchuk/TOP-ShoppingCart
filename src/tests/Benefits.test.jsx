import { describe, it, expect } from "vitest";
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import Benefits from "../components/Benefits/Benefits";
import { mockMatchMedia } from "./mockMatchMedia";

mockMatchMedia();

describe("Benefits component", () => {
  it("renders Benefits component", () => {
    const { container } = render(
      <MemoryRouter>
        <Benefits />
      </MemoryRouter>,
    );

    expect(container).toMatchSnapshot();
  });
});
