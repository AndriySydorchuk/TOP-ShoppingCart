import { LucideIcon } from "lucide-react";

export type CategoryKey = "electronics" | "jewelery" | "men's clothing" | "women's clothing";

export type CategoryCaptions = {
    [key in CategoryKey]: string;
};

interface Caption {
    desktop: string;
    mobile: string;
}

export interface Benefit {
    readonly title: string;
    readonly caption: Caption;
    readonly icon: LucideIcon;
}