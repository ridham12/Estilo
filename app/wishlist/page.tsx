import type { Metadata } from "next";
import { WishlistExperience } from "@/components/wishlist-experience";

export const metadata: Metadata = {
  title: "Wishlist",
  description: "Your saved ESTILO streetwear pieces."
};

export default function WishlistPage() {
  return (
    <section className="section-pad pt-32">
      <WishlistExperience />
    </section>
  );
}
