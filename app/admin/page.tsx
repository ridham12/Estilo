import type { Metadata } from "next";
import { Activity, Boxes, Cloud, KeyRound, ShieldAlert, WandSparkles } from "lucide-react";
import { collections, products } from "@/lib/products";

export const metadata: Metadata = {
  title: "Admin",
  description: "ESTILO modular commerce admin architecture for inventory, drops, security, and content operations."
};

export default function AdminPage() {
  const lowStock = products.filter((product) => Object.values(product.inventory).reduce((sum, count) => sum + count, 0) < 35);

  return (
    <section className="section-pad pt-32">
      <div className="content-max">
        <div className="mb-10 grid gap-5 md:grid-cols-[1fr_.7fr] md:items-end">
          <div>
            <p className="eyebrow">Role-based operations</p>
            <h1 className="display-type mt-3 text-[clamp(4rem,12vw,12rem)]">Control Room</h1>
          </div>
          <p className="body-muted">A production build should protect this route with RBAC and audit logs. The interface models catalog, campaign, inventory, and security operations.</p>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {[
            { icon: Boxes, title: "Products", value: products.length, text: "CMS-driven reusable templates" },
            { icon: WandSparkles, title: "Collections", value: collections.length, text: "Seasonal themes and campaigns" },
            { icon: ShieldAlert, title: "Low stock", value: lowStock.length, text: "Inventory alerts by SKU and size" }
          ].map((metric) => (
            <article key={metric.title} className="panel p-5">
              <metric.icon size={22} aria-hidden="true" />
              <p className="mt-6 text-sm font-black uppercase text-[color:var(--accent)]">{metric.title}</p>
              <p className="mt-2 text-6xl font-black">{metric.value}</p>
              <p className="mt-2 text-sm body-muted">{metric.text}</p>
            </article>
          ))}
        </div>

        <div className="mt-5 grid gap-5 lg:grid-cols-[1.15fr_.85fr]">
          <section className="panel overflow-hidden">
            <div className="border-b hairline p-5">
              <h2 className="font-black uppercase">Inventory watch</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full min-w-[720px] text-left text-sm">
                <thead className="border-b hairline text-xs uppercase text-[color:var(--muted)]">
                  <tr>
                    <th className="p-4">Product</th>
                    <th className="p-4">Collection</th>
                    <th className="p-4">Price</th>
                    <th className="p-4">Total units</th>
                    <th className="p-4">Signal</th>
                  </tr>
                </thead>
                <tbody>
                  {products.map((product) => {
                    const units = Object.values(product.inventory).reduce((sum, count) => sum + count, 0);
                    return (
                      <tr key={product.id} className="border-b hairline">
                        <td className="p-4 font-bold">{product.name}</td>
                        <td className="p-4 body-muted">{product.collection}</td>
                        <td className="p-4">Rs. {product.price}</td>
                        <td className="p-4">{units}</td>
                        <td className="p-4">
                          <span className={`rounded-full px-2 py-1 text-xs font-black ${units < 35 ? "bg-[color:var(--accent)] text-black" : "border hairline"}`}>
                            {units < 35 ? "Restock" : "Healthy"}
                          </span>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </section>

          <section className="grid gap-4">
            {[
              { icon: KeyRound, title: "RBAC", text: "Catalog, inventory, orders, and admin roles separated before mutations." },
              { icon: Activity, title: "Fraud Signals", text: "Velocity, payment mismatch, address risk, and bot-like checkout behavior." },
              { icon: Cloud, title: "Cloudflare Edge", text: "WAF, rate limiting, bot defense, DDoS protection, and image cache rules." }
            ].map((item) => (
              <article key={item.title} className="panel p-5">
                <item.icon size={22} aria-hidden="true" />
                <h3 className="mt-6 text-xl font-black uppercase">{item.title}</h3>
                <p className="mt-3 text-sm body-muted">{item.text}</p>
              </article>
            ))}
          </section>
        </div>
      </div>
    </section>
  );
}
