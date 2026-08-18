const imageModules = import.meta.glob("../assets/*.jpg", {eager: true});

export function getCategoryImage(category) {
  const key = `../assets/${category}.jpg`;
  return imageModules[key]?.default ?? null;
}