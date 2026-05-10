"use client";

import { Search } from "lucide-react";
import { useSearchParams } from "next/navigation";
import { useMemo, useState } from "react";
import { searchProducts } from "@/lib/search";
import { ProductCard } from "./product-card";

export function SearchExperience() {
  const params = useSearchParams();
  const [query, setQuery] = useState(params.get("query") ?? "");
  const results = useMemo(() => searchProducts(query), [query]);

  return (
    <div className="content-max">
      <div className="mb-10 max-w-4xl">
        <p className="eyebrow">AI-powered search layer</p>
        <h1 className="display-type mt-3 text-[clamp(4rem,12vw,12rem)]">Find The Fit</h1>
        <p className="mt-5 body-muted">
          Intent matching ranks product names, fabric, fit, collection mood, color, and tag signals.
        </p>
      </div>
      <label className="mb-10 flex min-h-16 items-center gap-3 rounded-full border hairline bg-[color:var(--bg-elevated)] px-5">
        <Search size={22} aria-hidden="true" />
        <input
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Try: oversized black tee, utility cargo, campus hoodie"
          className="w-full bg-transparent text-lg outline-none placeholder:text-[color:var(--muted)]"
        />
      </label>
      <div className="grid grid-cols-2 gap-x-3 gap-y-8 md:grid-cols-4 md:gap-5">
        {results.map((product) => (
          <ProductCard key={product.id} product={product} compact />
        ))}
      </div>
    </div>
  );
}
