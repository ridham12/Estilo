import type { Metadata } from "next";
import { CheckoutFlow } from "@/components/checkout-flow";

export const metadata: Metadata = {
  title: "Checkout",
  description: "Secure ESTILO checkout experience."
};

export default function CheckoutPage() {
  return (
    <section className="section-pad pt-32">
      <CheckoutFlow />
    </section>
  );
}
