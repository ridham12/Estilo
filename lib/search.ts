import { products } from "./products";

export function searchProducts(query: string) {
  const terms = query
    .toLowerCase()
    .split(/\s+/)
    .filter(Boolean);

  if (!terms.length) return products.slice(0, 6);

  return products
    .map((product) => {
      const haystack = [
        product.name,
        product.collection,
        product.color,
        product.fit,
        product.fabric,
        product.description,
        ...product.tags
      ]
        .join(" ")
        .toLowerCase();

      const score = terms.reduce((total, term) => {
        if (product.name.toLowerCase().includes(term)) return total + 5;
        if (product.tags.some((tag) => tag.includes(term))) return total + 3;
        if (haystack.includes(term)) return total + 1;
        return total;
      }, 0);

      return { product, score };
    })
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score || b.product.rating - a.product.rating)
    .map(({ product }) => product);
}
