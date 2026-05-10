import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const blocks = [
  {
    title: "Oversized Energy",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1300&h=900&q=82",
    href: "/search?query=oversized"
  },
  {
    title: "Utility Bottoms",
    image: "https://images.unsplash.com/photo-1516257984-b1b4d707412e?auto=format&fit=crop&w=1300&h=900&q=82",
    href: "/search?query=utility"
  },
  {
    title: "Soft Campus",
    image: "https://images.unsplash.com/photo-1551232864-3f0890e580d9?auto=format&fit=crop&w=1300&h=900&q=82",
    href: "/search?query=campus"
  }
];

export function GalleryBlocks() {
  return (
    <section className="section-pad">
      <div className="content-max">
        <div className="mb-8">
          <p className="eyebrow">Interactive gallery blocks</p>
          <h2 className="display-type mt-3 text-[clamp(3.2rem,8vw,8rem)]">Style Frequencies</h2>
        </div>
        <div className="grid gap-4 md:grid-cols-[1.25fr_.75fr]">
          {blocks.map((block, index) => (
            <Link
              key={block.title}
              href={block.href}
              className={`image-frame group min-h-[300px] ${index === 0 ? "md:row-span-2 md:min-h-[620px]" : ""}`}
              data-cursor="SHOP"
            >
              <Image src={block.image} alt={block.title} fill sizes={index === 0 ? "60vw" : "38vw"} className="object-cover transition duration-700 group-hover:scale-105" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/72 via-black/8 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-5 text-white">
                <h3 className="display-type text-5xl md:text-6xl">{block.title}</h3>
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-white text-black transition group-hover:bg-[color:var(--accent)]">
                  <ArrowUpRight size={19} aria-hidden="true" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
