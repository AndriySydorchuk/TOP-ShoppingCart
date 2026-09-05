import { describe, it, expect, vi, afterEach, beforeEach } from "vitest";
import { apiWrapper } from "../utils/apiWrapper";

describe("apiWrapper behaviour", () => {
    beforeEach(() => {
        vi.restoreAllMocks();
    });

    afterEach(() => {
        vi.unstubAllGlobals();
    });

    function mockFetchResponse(response: Partial<Response>) {
        const fetchSpy = vi.fn().mockResolvedValueOnce(response as Response);
        vi.stubGlobal("fetch", fetchSpy);
        return fetchSpy;
    }

    it("successfully calls fetch and returns parsed data", async () => {
        const mockData = { id: 1, name: "Test item" };
        const fetchSpy = mockFetchResponse({
            ok: true,
            status: 200,
            json: async () => mockData,
        });

        const response = await apiWrapper<typeof mockData>("https://api.example.com/item");

        expect(fetchSpy).toHaveBeenCalledTimes(1);
        expect(fetchSpy).toHaveBeenCalledWith("https://api.example.com/item", undefined);
        expect(response).toEqual(mockData);
    })

    it("throws an error when response is not ok", async () => {
        const fetchSpy = mockFetchResponse({
            ok: false,
            status: 403,
            statusText: "Forbidden",
        });

        await expect(apiWrapper("https://api.example.com")).rejects.toThrow("API error: Forbidden");
    });

    it("throws an error when fetch fails", async () => {
        const fetchSpy = vi.fn().mockRejectedValueOnce(new Error("Network failure"));
        vi.stubGlobal("fetch", fetchSpy);

        await expect(apiWrapper("https://api.example.com")).rejects.toThrow("Network failure");
    });

    describe("config parameter behaviour", () => {
        it("calls fetch with undefined config when omitted", async () => {
            const fetchSpy = mockFetchResponse({
                ok: true,
                json: async () => ({}),
            });

            await apiWrapper("https://api.example.com/products");

            expect(fetchSpy).toHaveBeenCalledWith("https://api.example.com/products", undefined);
        });

        it("passes custom config options (method, headers, body) to fetch", async () => {
            const fetchSpy = mockFetchResponse({
                ok: true,
                json: async () => ({ success: true }),
            });

            const config: RequestInit = {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify({ item: "book", quantity: 2 }),
            };

            await apiWrapper("https://api.example.com/cart", config);

            expect(fetchSpy).toHaveBeenCalledWith("https://api.example.com/cart", config);
        });

        it("passes AbortSignal / cancellation options via config", async () => {
            const fetchSpy = mockFetchResponse({
                ok: true,
                json: async () => ({}),
            });

            const controller = new AbortController();
            const config: RequestInit = { signal: controller.signal };

            await apiWrapper("https://api.example.com/products", config);

            expect(fetchSpy).toHaveBeenCalledWith(
                "https://api.example.com/products",
                expect.objectContaining({
                    signal: controller.signal,
                })
            );
        });
    });
});