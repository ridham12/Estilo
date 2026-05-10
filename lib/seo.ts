import type { Product } from "./types";

export const siteUrl = "https://estilo.example.com";

export function productSchema(product: Product) {
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    image: product.images.map((image) => image.src),
    description: product.description,
    brand: {
      "@type": "Brand",
      name: "ESTILO"
    },
    sku: product.id,
    color: product.color,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: product.rating,
      reviewCount: product.reviewCount
    },
    offers: {
      "@type": "Offer",
      priceCurrency: "INR",
      price: product.price,
      availability: Object.values(product.inventory).some((count) => count > 0)
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `${siteUrl}/product/${product.slug}`
    }
  };
}

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "ESTILO",
    url: siteUrl,
    logo: `${siteUrl}/icon.svg`,
    sameAs: ["https://www.instagram.com/estilo"]
  };
}
