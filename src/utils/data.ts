import { Truck, SquareArrowLeft, BadgeCheck, Headset } from "lucide-react";
import { CategoryCaptions, Benefit } from "../types";

export const categoryCaptions: CategoryCaptions = {
  electronics: "Premium tech essentials.",
  jewelery: "Timeless elegance.",
  ["men's clothing"]: "Modern masculine style.",
  ["women's clothing"]: "chic feminine essentials.",
}

export const benefits: Benefit[] = [
  {
    title: "Free Shipping",
    caption: {
      desktop: "On all orders over $150. Fast, reliable delivery to your door.",
      mobile: "On orders over $100",
    },
    icon: Truck,
  },
  {
    title: "Easy Returns",
    caption: {
      desktop: "30-day hassle-free return policy. We make it simple.",
      mobile: "30-day policy",
    },
    icon: SquareArrowLeft,
  },
  {
    title: "Premium Quality",
    caption: {
      desktop: "Curated goods crafted from the finest materials.",
      mobile: "",
    },
    icon: BadgeCheck,
  },
  {
    title: "24/7 Support",
    caption: {
      desktop: "Our concierge team is here to assist you anytime.",
      mobile: "",
    },
    icon: Headset
  },
]