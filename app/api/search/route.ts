import { NextRequest, NextResponse } from "next/server";
import { searchProducts } from "@/lib/search";

export function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get("q")?.slice(0, 80) ?? "";
  const results = searchProducts(query).slice(0, 8).map((product) => ({
    id: product.id,
    slug: product.slug,
    name: product.name,
    collection: product.collection,
    price: product.price,
    image: product.images[0],
    tags: product.tags
  }));

  return NextResponse.json(
    {
      query,
      mode: "intent-ranked",
      results
    },
    {
      headers: {
        "Cache-Control": "private, max-age=20",
        "X-RateLimit-Policy": "edge-rate-limit-required-in-production"
      }
    }
  );
}
