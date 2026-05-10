import type { Metadata } from "next";
import { Suspense } from "react";
import { SearchExperience } from "@/components/search-experience";

export const metadata: Metadata = {
  title: "Search",
  description: "Search ESTILO streetwear by style intent, color, fabric, drop, and fit."
};

export default function SearchPage() {
  return (
    <section className="section-pad pt-32">
      <Suspense fallback={<div className="content-max body-muted">Loading search...</div>}>
        <SearchExperience />
      </Suspense>
    </section>
  );
}
