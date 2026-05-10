import type { Metadata } from "next";
import Link from "next/link";
import { Bell, LockKeyhole, PackageCheck, ShieldCheck, UserRound } from "lucide-react";

export const metadata: Metadata = {
  title: "Account",
  description: "ESTILO account access, order tracking, wishlist, and style preferences."
};

export default function AccountPage() {
  return (
    <section className="section-pad pt-32">
      <div className="content-max">
        <div className="mb-10 max-w-4xl">
          <p className="eyebrow">Secure account layer</p>
          <h1 className="display-type mt-3 text-[clamp(4rem,12vw,12rem)]">Account</h1>
          <p className="mt-5 body-muted">Login, order history, style preferences, and wishlist sync sit behind encrypted sessions in production.</p>
        </div>

        <div className="grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
          <section className="panel p-5">
            <div className="mb-5 flex items-center gap-2">
              <UserRound size={19} aria-hidden="true" />
              <h2 className="font-black uppercase">Sign in</h2>
            </div>
            <div className="grid gap-3">
              <input placeholder="Email" className="rounded-md border hairline bg-transparent px-4 py-3 outline-none" />
              <input placeholder="Password" type="password" className="rounded-md border hairline bg-transparent px-4 py-3 outline-none" />
              <button className="btn-primary" type="button">
                <LockKeyhole size={17} aria-hidden="true" />
                Continue
              </button>
            </div>
          </section>

          <section className="grid gap-4 md:grid-cols-3">
            {[
              { icon: PackageCheck, title: "Orders", text: "Track dispatch, exchanges, and delivery." },
              { icon: Bell, title: "Drop alerts", text: "Follow capsules, sizes, and restocks." },
              { icon: ShieldCheck, title: "Session security", text: "Secure cookies, CSRF, and device review." }
            ].map((item) => (
              <article key={item.title} className="panel p-5">
                <item.icon size={22} aria-hidden="true" />
                <h3 className="mt-6 text-xl font-black uppercase">{item.title}</h3>
                <p className="mt-3 text-sm body-muted">{item.text}</p>
              </article>
            ))}
          </section>
        </div>

        <Link href="/wishlist" className="btn-secondary mt-6">Open wishlist</Link>
      </div>
    </section>
  );
}
