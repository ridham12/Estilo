import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { JsonLd } from "@/components/json-ld";
import { ProductDetail } from "@/components/product-detail";
import { getProduct, getRelatedProducts, products } from "@/lib/products";
import { productSchema } from "@/lib/seo";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) return {};

  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: `${product.name} | ESTILO`,
      description: product.description,
      images: product.images.map((image) => ({ url: image.src, width: 1200, height: 1500, alt: image.alt }))
    }
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = getProduct(slug);
  if (!product) notFound();

  return (
    <section className="section-pad pt-32">
      <JsonLd data={productSchema(product)} />
      <ProductDetail product={product} related={getRelatedProducts(product)} />
    </section>
  );
}
