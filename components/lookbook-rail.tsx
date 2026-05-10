"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { useRef } from "react";

const looks = [
  {
    title: "Underpass Layer",
    copy: "matte vest / washed tee / straight pant",
    image: "https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1200&h=1600&q=82",
    href: "/product/underpass-utility-vest"
  },
  {
    title: "Campus Static",
    copy: "boxy hoodie / wide denim / low sneaker",
    image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=1200&h=1600&q=82",
    href: "/product/archive-boxy-hoodie"
  },
  {
    title: "Metro Graphic",
    copy: "oversized tee / cargo trouser / utility cap",
    image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1200&h=1600&q=82",
    href: "/product/route-cargo-trouser"
  },
  {
    title: "Late Bell",
    copy: "rib polo / faded denim / slim belt",
    image: "https://images.unsplash.com/photo-1581044777550-4cfa60707c03?auto=format&fit=crop&w=1200&h=1600&q=82",
    href: "/product/late-bell-knit-polo"
  }
];

export function LookbookRail() {
  const railRef = useRef<HTMLDivElement | null>(null);

  const move = (direction: number) => {
    const rail = railRef.current;
    if (!rail) return;
    rail.scrollBy({ left: direction * rail.clientWidth * 0.75, behavior: "smooth" });
  };

  return (
    <section className="overflow-hidden border-y hairline py-12 md:py-16">
      <div className="mb-8 flex items-end justify-between gap-5 px-5 md:px-10">
        <div>
          <p className="eyebrow">Horizontal lookbook</p>
          <h2 className="display-type mt-3 text-[clamp(3.2rem,8vw,8rem)]">Street Sets</h2>
        </div>
        <div className="hidden gap-2 md:flex">
          <button className="icon-btn" type="button" aria-label="Previous look" onClick={() => move(-1)}>
            <ArrowLeft size={18} aria-hidden="true" />
          </button>
          <button className="icon-btn" type="button" aria-label="Next look" onClick={() => move(1)}>
            <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div ref={railRef} className="flex snap-x gap-4 overflow-x-auto px-5 pb-2 md:px-10 no-scrollbar">
        {looks.map((look, index) => (
          <Link
            key={look.title}
            href={look.href}
            className={`image-frame group relative h-[66vh] min-h-[450px] w-[78vw] shrink-0 snap-start md:w-[34vw] ${
              index % 2 ? "md:mt-12" : ""
            }`}
            data-cursor="LOOK"
          >
            <Image src={look.image} alt={look.title} fill sizes="(max-width: 768px) 78vw, 34vw" className="object-cover transition duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/6 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-5 text-white">
              <p className="text-xs font-black uppercase text-[color:var(--accent)]">Look 0{index + 1}</p>
              <h3 className="display-type mt-2 text-5xl">{look.title}</h3>
              <p className="mt-2 text-sm text-white/72">{look.copy}</p>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
