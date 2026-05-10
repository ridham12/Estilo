import type { Metadata } from "next";
import { CartExperience } from "@/components/cart-experience";

export const metadata: Metadata = {
  title: "Cart",
  description: "Review your ESTILO shopping bag and continue to secure checkout."
};

export default function CartPage() {
  return (
    <section className="section-pad pt-32">
      <CartExperience />
    </section>
  );
}
