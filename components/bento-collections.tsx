import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { collections } from "@/lib/products";

export function BentoCollections() {
  return (
    <section className="section-pad pt-10">
      <div className="content-max">
        <div className="mb-8 grid gap-5 md:grid-cols-[.9fr_1.1fr] md:items-end">
          <div>
            <p className="eyebrow">Featured collection system</p>
            <h2 className="display-type mt-3 text-[clamp(3.4rem,8vw,8rem)]">Drop Map</h2>
          </div>
          <p className="max-w-2xl body-muted md:justify-self-end">
            Three modular capsules, each with its own palette, product logic, and campaign surface.
          </p>
        </div>

        <div className="grid auto-rows-[230px] gap-4 md:grid-cols-6 md:auto-rows-[190px] lg:auto-rows-[230px]">
          {collections.map((collection, index) => (
            <Link
              key={collection.slug}
              href={`/collections/${collection.slug}`}
              className={`image-frame group block ${
                index === 0 ? "md:col-span-3 md:row-span-2" : index === 1 ? "md:col-span-3" : "md:col-span-3"
              }`}
              data-cursor="OPEN"
            >
              <Image src={collection.image} alt={`${collection.title} collection`} fill sizes="(max-width: 768px) 92vw, 48vw" className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/18 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-5">
                <div className="flex items-end justify-between gap-4">
                  <div>
                    <p className="text-xs font-black uppercase" style={{ color: collection.accent }}>
                      {collection.mood}
                    </p>
                    <h3 className="display-type mt-2 text-5xl text-white md:text-6xl">{collection.title}</h3>
                  </div>
                  <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-black transition group-hover:bg-[color:var(--accent)]">
                    <ArrowUpRight size={19} aria-hidden="true" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
