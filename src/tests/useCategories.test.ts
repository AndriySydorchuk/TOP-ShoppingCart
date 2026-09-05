import { describe, it, expect, vi, afterEach } from "vitest";
import { renderHook, waitFor } from "@testing-library/react";
import useCategories from "../hooks/useCategories";
import { apiWrapper } from "../utils/apiWrapper";

vi.mock("../utils/apiWrapper");

describe("useCategories behaviour", () => {
    afterEach(() => {
        vi.resetAllMocks();
    })

    it("has correct initial state before fetch completes", () => {
        vi.mocked(apiWrapper).mockResolvedValue({});

        const { result } = renderHook(() => useCategories());

        expect(result.current.categories).toBeNull();
        expect(result.current.loading).toBe(true);
        expect(result.current.error).toBeNull();
    });

    it("fetches categories successfully and updates state", async () => {
        const mockCategories = ["electronics", "jewelery"];
        vi.mocked(apiWrapper).mockResolvedValue(mockCategories);

        const { result } = renderHook(() => useCategories());

        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        expect(result.current.categories).toEqual(mockCategories);
        expect(result.current.error).toBeNull();
    });

    it("handles error state", async () => {
        const apiError = new Error("API error: Forbidden");

        vi.mocked(apiWrapper).mockRejectedValue(apiError);

        const { result } = renderHook(() => useCategories());

        await waitFor(() => {
            expect(result.current.loading).toBe(false);
        });

        expect(result.current.categories).toBeNull();
        expect(result.current.error).toEqual(apiError);
    });
});