import { useOutletContext } from "react-router";
import { CartContextType } from "../types";

export function useCartContext() {
    return useOutletContext<CartContextType>();
}