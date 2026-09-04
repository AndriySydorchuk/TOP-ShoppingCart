import { CategoryKey } from "../types";

const imageModules = import.meta.glob<{ default: string }>("../assets/*.jpg", { eager: true });

export function getCategoryImage(category: CategoryKey): string | undefined {
  const key = `../assets/${category}.jpg`;
  return imageModules[key]?.default;
}