import { BentoCollections } from "@/components/bento-collections";
import { EditorialCampaign } from "@/components/editorial-campaign";
import { FloatingCta } from "@/components/floating-cta";
import { GalleryBlocks } from "@/components/gallery-blocks";
import { Hero } from "@/components/hero";
import { LookbookRail } from "@/components/lookbook-rail";
import { ProductStrip } from "@/components/product-strip";
import { SmartRecommendations } from "@/components/smart-recommendations";
import { CommunityUgc } from "@/components/community-ugc";
import { featuredSlugs, getProductsBySlugs, trendingSlugs } from "@/lib/products";

export default function HomePage() {
  return (
    <>
      <Hero />
      <BentoCollections />
      <LookbookRail />
      <ProductStrip eyebrow="Trending product loop" title="Moving Fast" products={getProductsBySlugs(trendingSlugs)} />
      <EditorialCampaign />
      <CommunityUgc />
      <GalleryBlocks />
      <ProductStrip eyebrow="Featured collection edit" title="Shop The Grid" products={getProductsBySlugs(featuredSlugs)} />
      <SmartRecommendations />
      <FloatingCta />
    </>
  );
}
