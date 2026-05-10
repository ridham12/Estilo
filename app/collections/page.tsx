import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CollectionExperience } from "@/components/collection-experience";
import { collections, products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Collections",
  description: "Shop ESTILO streetwear collections across Metro Drop, After Class, and Night Market capsules."
};

export default function CollectionsPage() {
  return (
    <section className="section-pad pt-32">
      <div className="content-max">
        <div className="mb-10 grid gap-5 md:grid-cols-[1fr_.7fr] md:items-end">
          <div>
            <p className="eyebrow">Collection architecture</p>
            <h1 className="display-type mt-3 text-[clamp(4rem,12vw,13rem)]">All Drops</h1>
          </div>
          <p className="body-muted">
            Every capsule is data-driven, filterable, SEO-friendly, and ready for future seasonal themes.
          </p>
        </div>

        <div className="mb-14 grid gap-4 md:grid-cols-3">
          {collections.map((collection) => (
            <Link key={collection.slug} href={`/collections/${collection.slug}`} className="image-frame group aspect-[4/5]" data-cursor="DROP">
              <Image src={collection.image} alt={collection.title} fill sizes="(max-width: 768px) 90vw, 31vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/74 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white">
                <div>
                  <p className="text-xs font-black uppercase" style={{ color: collection.accent }}>{collection.mood}</p>
                  <h2 className="display-type mt-2 text-5xl">{collection.title}</h2>
                </div>
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-white text-black transition group-hover:bg-[color:var(--accent)]">
                  <ArrowUpRight size={18} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>

        <CollectionExperience products={products} />
      </div>
    </section>
  );
}
