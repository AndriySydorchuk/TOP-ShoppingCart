import { describe, it, expect } from "vitest";
import { getCategoryImage } from "../utils/categoryImages";
import { CategoryKey } from "../types";

describe("getCategoryImages utility behaviour", () => {
    const validCategories: CategoryKey[] = [
        "electronics",
        "jewelery",
        "men's clothing",
        "women's clothing",
    ];

    it.each(validCategories)("returns a valide image path for cateogry '$s'", (category) => {
        const imagePath = getCategoryImage(category);

        expect(imagePath).toBeDefined();
        expect(decodeURIComponent(imagePath!)).toMatch(new RegExp(`${category}\\.jpg$`, "i"));
    });

    it("returns undefined for unknown or invalid category keys", () => {
        const imagePath = getCategoryImage("non-existent-category" as CategoryKey);
        expect(imagePath).toBeUndefined();
    });
});
