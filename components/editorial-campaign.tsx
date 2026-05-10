import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function EditorialCampaign() {
  return (
    <section className="section-pad overflow-hidden">
      <div className="content-max grid gap-5 md:grid-cols-[.82fr_1.18fr] md:items-center">
        <div className="relative z-10">
          <p className="eyebrow">Editorial campaign</p>
          <h2 className="display-type mt-4 text-[clamp(3.5rem,9vw,9rem)]">Night Market Uniform</h2>
          <p className="mt-5 max-w-xl text-lg body-muted">
            Charcoal layers, crisp nylon, compact utility. Built for the city after class, after work, after plans change.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/collections/night-market" className="btn-primary">
              Shop campaign
              <ArrowRight size={17} aria-hidden="true" />
            </Link>
            <Link href="/product/nocturne-nylon-shirt" className="btn-secondary">
              Key piece
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-[.75fr_1fr] gap-4">
          <div className="image-frame mt-16 aspect-[3/4]">
            <Image src="https://images.unsplash.com/photo-1516762689617-e1cffcef479d?auto=format&fit=crop&w=900&h=1200&q=82" alt="Layered night market editorial portrait" fill sizes="30vw" className="object-cover" />
          </div>
          <div className="image-frame aspect-[4/5]">
            <Image src="https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=1100&h=1400&q=82" alt="Night Market campaign utility look" fill sizes="46vw" className="object-cover" />
          </div>
        </div>
      </div>
    </section>
  );
}
