import { describe, it, expect, vi, afterEach } from "vitest";
import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import QuantityCounter from "../components/QuantityCounter/QuantityCounter";
import userEvent from "@testing-library/user-event";
import { useState } from "react";

function getMockProps(overrides = {}) {
  return {
    count: 1,
    setCount: vi.fn(),
    inputVal: "1",
    setInputVal: vi.fn(),
    product: {},
    cart: { products: [] },
    setCart: vi.fn(),
    isUpdateCart: false,
    ...overrides,
  };
}

function QuantityCounterHarness(initialProps) {
  const [count, setCount] = useState(initialProps.count);
  const [inputVal, setInputVal] = useState(initialProps.inputVal);

  return (
    <QuantityCounter
      {...initialProps}
      count={count}
      setCount={setCount}
      inputVal={inputVal}
      setInputVal={setInputVal}
    />
  );
}

describe("QuantityCounter component", () => {
  afterEach(() => {
    vi.resetAllMocks();
  });

  it("renders QuantityCounter content", () => {
    const { container } = render(
      <MemoryRouter>
        <QuantityCounter {...getMockProps()} />
      </MemoryRouter>,
    );

    expect(container).toMatchSnapshot();
  });

  it("calls setCount with count + 1 when increment is clicked", async () => {
    const user = userEvent.setup();

    const mockProps = getMockProps();
    render(
      <MemoryRouter>
        <QuantityCounter {...mockProps} />
      </MemoryRouter>,
    );

    const incrementBtn = screen.getByRole("button", {
      name: /increase quantity/i,
    });

    await user.click(incrementBtn);

    expect(mockProps.setCount).toHaveBeenCalledWith(2);
    expect(mockProps.setInputVal).toHaveBeenCalledWith("2");
  });

  it("calls setCount with count - 1 when decrement is clicked", async () => {
    const user = userEvent.setup();

    const mockProps = getMockProps({ count: 2 });
    render(
      <MemoryRouter>
        <QuantityCounter {...mockProps} />
      </MemoryRouter>,
    );

    const decrementBtn = screen.getByRole("button", { name: /\bdecrease\b/i });

    await user.click(decrementBtn);

    expect(mockProps.setCount).toHaveBeenCalledWith(1);
    expect(mockProps.setInputVal).toHaveBeenCalledWith("1");
  });

  it("doesn't decrement to value lower than 1", async () => {
    const user = userEvent.setup();

    const mockProps = getMockProps();
    render(
      <MemoryRouter>
        <QuantityCounter {...mockProps} />
      </MemoryRouter>,
    );

    const decrementBtn = screen.getByRole("button", { name: /\bdecrease\b/i });

    await user.click(decrementBtn);

    expect(mockProps.setCount).not.toHaveBeenCalled();
    expect(mockProps.setInputVal).not.toHaveBeenCalled();
  });

  it("updates displayed count when a value is typed into the input", async () => {
    const user = userEvent.setup();

    const mockProps = getMockProps();
    render(
      <MemoryRouter>
        <QuantityCounterHarness {...mockProps} />
      </MemoryRouter>,
    );

    const input = screen.getByRole("spinbutton");

    await user.type(input, "{backspace}5");

    expect(input).toHaveValue(5);
  });

  it("increments from a typed value when increase btn is clicked", async () => {
    const user = userEvent.setup();

    const mockProps = getMockProps();
    render(
      <MemoryRouter>
        <QuantityCounterHarness {...mockProps} />
      </MemoryRouter>,
    );

    const input = screen.getByRole("spinbutton");

    await user.type(input, "{backspace}5");

    const incrementBtn = screen.getByRole("button", {
      name: /increase quantity/i,
    });

    await user.click(incrementBtn);

    expect(input).toHaveValue(6);
  });

  it("decrements from a typed value when decrease btn is clicked", async () => {
    const user = userEvent.setup();

    const mockProps = getMockProps();
    render(
      <MemoryRouter>
        <QuantityCounterHarness {...mockProps} />
      </MemoryRouter>,
    );

    const input = screen.getByRole("spinbutton");

    await user.type(input, "{backspace}5");

    const decrementBtn = screen.getByRole("button", { name: /\bdecrease\b/i });

    await user.click(decrementBtn);

    expect(input).toHaveValue(4);
  });

  it("clamps input value to 1 on blur when typed value is below minimum", async () => {
    const user = userEvent.setup();

    const mockProps = getMockProps();
    render(
      <MemoryRouter>
        <QuantityCounterHarness {...mockProps} />
      </MemoryRouter>,
    );

    const input = screen.getByRole("spinbutton");

    await user.type(input, "{backspace}-1");

    await user.tab(); //triggers onBlur

    expect(input).toHaveValue(1);
  });

  it("clamps input value to 1 on blur when value is removed by typing", async () => {
    const user = userEvent.setup();

    const mockProps = getMockProps();
    render(
      <MemoryRouter>
        <QuantityCounterHarness {...mockProps} />
      </MemoryRouter>,
    );

    const input = screen.getByRole("spinbutton");

    await user.type(input, "{backspace}");
    expect(input).not.toHaveValue();

    await user.tab();

    expect(input).toHaveValue(1);
  });
});
