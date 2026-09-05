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

export interface Product {
    id: number,
    title: string;
    price: number;
    description: string;
    category: CategoryKey;
    image: string;
    rating: {
        rate: number;
        count: number;
    }
}

export interface CartProduct {
    productId: number;
    quantity: number;
}

export interface Cart {
    products: CartProduct[]
}

export type CartContextType = [Cart, React.Dispatch<React.SetStateAction<Cart>>];