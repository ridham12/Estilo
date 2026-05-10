import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CollectionExperience } from "@/components/collection-experience";
import { collections, getCollection, getProductsByCollection } from "@/lib/products";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return collections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) return {};

  return {
    title: collection.title,
    description: collection.description,
    openGraph: {
      title: `${collection.title} | ESTILO`,
      description: collection.description,
      images: [{ url: collection.image, width: 1200, height: 1500, alt: collection.title }]
    }
  };
}

export default async function CollectionPage({ params }: PageProps) {
  const { slug } = await params;
  const collection = getCollection(slug);
  if (!collection) notFound();

  const collectionProducts = getProductsByCollection(collection.slug);

  return (
    <section className="section-pad pt-28">
      <div className="content-max">
        <div className="grid min-h-[58vh] gap-6 md:grid-cols-[.9fr_1.1fr] md:items-end">
          <div className="pb-5">
            <p className="eyebrow">{collection.mood}</p>
            <h1 className="display-type mt-4 text-[clamp(4.5rem,13vw,14rem)]">{collection.title}</h1>
            <p className="mt-5 max-w-2xl text-lg body-muted">{collection.description}</p>
          </div>
          <div className="image-frame aspect-[4/3] md:aspect-[5/4]">
            <Image src={collection.image} alt={collection.title} fill priority sizes="(max-width: 768px) 94vw, 50vw" className="object-cover" />
          </div>
        </div>

        <div className="mt-12">
          <CollectionExperience products={collectionProducts} />
        </div>
      </div>
    </section>
  );
}
