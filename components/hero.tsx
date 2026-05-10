import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import HeroScene from "./hero-scene";

export function Hero() {
  return (
    <section className="relative min-h-[92svh] overflow-hidden px-5 pb-14 pt-28 md:min-h-[88vh] md:px-10 md:pt-32">
      <Image
        src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=2200&h=1500&q=82"
        alt="ESTILO streetwear campaign model in dark urban styling"
        fill
        priority
        sizes="100vw"
        className="object-cover opacity-48 md:opacity-38"
      />
      <div className="absolute inset-0 bg-[linear-gradient(90deg,var(--bg)_0%,rgba(8,8,7,.72)_36%,rgba(8,8,7,.16)_100%)]" />
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[color:var(--bg)] to-transparent" />
      <div className="absolute right-0 top-10 h-[76vh] w-[58vw] opacity-95">
        <HeroScene />
      </div>

      <div className="content-max relative z-10 grid min-h-[calc(88vh-9rem)] items-end md:grid-cols-[1.05fr_.95fr]">
        <div className="pb-7">
          <p className="eyebrow mb-5 flex items-center gap-2">
            <Sparkles size={15} aria-hidden="true" />
            Metro Drop 01 / fast streetwear
          </p>
          <h1 className="display-type max-w-5xl text-[clamp(5rem,17vw,18rem)]">
            ESTILO
          </h1>
          <div className="mt-5 grid max-w-2xl gap-5 md:grid-cols-[1fr_auto] md:items-end">
            <p className="text-lg leading-relaxed text-[color:var(--muted)] md:text-xl">
              A futuristic underground streetwear gallery built for quick decisions, sharp fits, and repeat drops.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/collections/metro-drop" className="btn-primary" data-cursor="SHOP">
                Shop drop
                <ArrowRight size={17} aria-hidden="true" />
              </Link>
              <Link href="/collections" className="btn-secondary" data-cursor="VIEW">
                Collections
              </Link>
            </div>
          </div>
        </div>

        <div className="hidden self-center justify-self-end md:block">
          <div className="grid w-[min(36vw,460px)] grid-cols-[1fr_.82fr] gap-3">
            <div className="mt-16 border-l hairline pl-4">
              <p className="text-6xl font-black leading-none text-[color:var(--accent)]">24H</p>
              <p className="mt-2 text-sm body-muted">metro dispatch window</p>
            </div>
            <div className="border-l hairline pl-4">
              <p className="text-6xl font-black leading-none">9</p>
              <p className="mt-2 text-sm body-muted">launch fits live now</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
