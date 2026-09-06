import { describe, it, expect } from "vitest";
import { renderHook } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { useTypedSearchParams } from "../hooks/useTypedSearchParams";
import { act } from "react";

describe("useTypedSearchParams behaviour", () => {
  describe("getParam execution", () => {
    it("returns the correct string value for initial query parameter electronics", () => {
      const { result } = renderHook(() => useTypedSearchParams(), {
        wrapper: ({ children }) => (
          <MemoryRouter initialEntries={["/shop?category=electronics"]}>
            {children}
          </MemoryRouter>
        ),
      });

      const param = result.current.getParam("category");

      expect(param).toBe("electronics");
    });

    it("returns null when the key does not exist", () => {
      const { result } = renderHook(() => useTypedSearchParams(), {
        wrapper: ({ children }) => (
          <MemoryRouter initialEntries={["/shop?category=all"]}>
            {children}
          </MemoryRouter>
        ),
      });

      const nonExistingParam = result.current.getParam("nonExistentKey");

      expect(nonExistingParam).toBeNull();
    });

    it("returns null for any key when initial search params are empty", () => {
      const { result } = renderHook(() => useTypedSearchParams(), {
        wrapper: ({ children }) => (
          <MemoryRouter initialEntries={["/"]}>{children}</MemoryRouter>
        ),
      });

      const possibleParam = result.current.getParam("category");
      const nonExistingParam = result.current.getParam("nonExistingKey");

      expect(possibleParam).toBeNull();
      expect(nonExistingParam).toBeNull();
    });
  });

  describe("setParams execution", () => {
    it("sets a new parameter via object", () => {
      const { result } = renderHook(() => useTypedSearchParams(), {
        wrapper: ({ children }) => <MemoryRouter>{children}</MemoryRouter>,
      });

      expect(result.current.getParam("page")).toBeNull();

      act(() => {
        result.current.setParams({ page: "2" });
      });
      expect(result.current.getParam("page")).toBe("2");
    });

    it("sets multiple parameters simultaneously via object", () => {
      const { result } = renderHook(() => useTypedSearchParams(), {
        wrapper: ({ children }) => <MemoryRouter>{children}</MemoryRouter>,
      });

      expect(result.current.getParam("category")).toBeNull();
      expect(result.current.getParam("page")).toBeNull();

      act(() => {
        result.current.setParams({ category: "books", page: "2" });
      });

      expect(result.current.getParam("category")).toBe("books");
      expect(result.current.getParam("page")).toBe("2");
    });

    it("overwrites existing parameter via object", () => {
      const { result } = renderHook(() => useTypedSearchParams(), {
        wrapper: ({ children }) => (
          <MemoryRouter initialEntries={["?sort=asc"]}>{children}</MemoryRouter>
        ),
      });

      expect(result.current.getParam("sort")).toBe("asc");

      act(() => {
        result.current.setParams({ sort: "desc" });
      });

      expect(result.current.getParam("sort")).toBe("desc");
    });

    it("reads a valid prev state in functional update", () => {
      const { result } = renderHook(() => useTypedSearchParams(), {
        wrapper: ({ children }) => (
          <MemoryRouter initialEntries={["?sort=asc"]}>{children}</MemoryRouter>
        ),
      });

      expect(result.current.getParam("sort")).toBe("asc");

      act(() => {
        result.current.setParams((prev) => ({
          sort: prev.get("sort") === "asc" ? "desc" : "asc",
        }));
      });

      expect(result.current.getParam("sort")).toBe("desc");
    });

    it("updates on empty parameters in functional update", () => {
      const { result } = renderHook(() => useTypedSearchParams(), {
        wrapper: ({ children }) => <MemoryRouter>{children}</MemoryRouter>,
      });

      expect(result.current.getParam("page")).toBeNull();

      act(() => {
        result.current.setParams(() => ({
          page: "2",
        }));
      });

      expect(result.current.getParam("page")).toBe("2");
    });

    it("performs consecutive parameter update", () => {
      const { result } = renderHook(() => useTypedSearchParams(), {
        wrapper: ({ children }) => (
          <MemoryRouter initialEntries={["?page=2"]}>{children}</MemoryRouter>
        ),
      });

      expect(result.current.getParam("page")).toBe("2");

      act(() => {
        result.current.setParams({ page: "3" });
      });

      expect(result.current.getParam("page")).toBe("3");

      act(() => {
        result.current.setParams({ page: "4" });
      });

      expect(result.current.getParam("page")).toBe("4");
    });
  });

  describe("raw search params access", () => {
    it("is an instance of URLSearchParams", () => {
      const { result } = renderHook(() => useTypedSearchParams(), {
        wrapper: ({ children }) => (
          <MemoryRouter initialEntries={["?page=2"]}>{children}</MemoryRouter>
        ),
      });

      expect(result.current.searchParams).toBeInstanceOf(URLSearchParams);
    });

    it("returns the param value using standard method get", () => {
      const { result } = renderHook(() => useTypedSearchParams(), {
        wrapper: ({ children }) => (
          <MemoryRouter initialEntries={["?page=2"]}>{children}</MemoryRouter>
        ),
      });

      expect(result.current.searchParams.get("page")).toBe("2");
    });

    it("sets the new param value using standard method set", () => {
      const { result } = renderHook(() => useTypedSearchParams(), {
        wrapper: ({ children }) => <MemoryRouter>{children}</MemoryRouter>,
      });

      expect(result.current.searchParams.get("page")).toBeNull();

      act(() => {
        result.current.searchParams.set("page", "2");
      });

      expect(result.current.searchParams.get("page")).toBe("2");
    });

    it("returns a query string using standard method toString", () => {
      const { result } = renderHook(() => useTypedSearchParams(), {
        wrapper: ({ children }) => (
          <MemoryRouter initialEntries={["?page=2"]}>{children}</MemoryRouter>
        ),
      });

      expect(result.current.searchParams.toString()).toBe("page=2");
    });
  });

  describe("special / encoded characters handling", () => {
    it("handles values with spaces and reserved symbols correctly in setParams", () => {
      const { result } = renderHook(() => useTypedSearchParams(), {
        wrapper: ({ children }) => <MemoryRouter>{children}</MemoryRouter>,
      });

      act(() => {
        result.current.setParams({ query: "react & vitest", price: "$100" });
      });

      expect(result.current.getParam("query")).toBe("react & vitest");
      expect(result.current.getParam("price")).toBe("$100");

      expect(result.current.searchParams.toString()).toBe(
        "query=react+%26+vitest&price=%24100",
      );
    });

    it("decodes URL-encoded parameters on initial load", () => {
      const { result } = renderHook(() => useTypedSearchParams(), {
        wrapper: ({ children }) => (
          <MemoryRouter initialEntries={["/?tag=c%2B%2B"]}>
            {children}
          </MemoryRouter>
        ),
      });

      expect(result.current.getParam("tag")).toBe("c++");
    });
  });
});
