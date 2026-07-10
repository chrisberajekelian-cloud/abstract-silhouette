"use client";

import { useCart } from "@/lib/cart-context";

export default function Header() {
  const { totalCount } = useCart();
  const dateline = new Date().toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <header className="rule border-b border-t-0 border-bone">
      <div className="mx-auto max-w-6xl px-6 py-5 flex items-baseline justify-between flex-wrap gap-3">
        <a
          href="/"
          className="font-display text-3xl font-extrabold tracking-tight uppercase"
        >
          Abstract Silhouette
        </a>
        <nav className="flex items-center gap-6 font-mono text-xs uppercase tracking-widest text-slate">
          <a href="/collections/shirts" className="hover:text-signal transition-colors">
            Shirts
          </a>
          <a href="/collections/hoodies" className="hover:text-signal transition-colors">
            Hoodies
          </a>
          <a href="/collections/hats" className="hover:text-signal transition-colors">
            Hats
          </a>
          <a href="/cart" className="hover:text-signal transition-colors">
            Cart ({totalCount})
          </a>
        </nav>
      </div>
      <div className="mx-auto max-w-6xl px-6 pb-3 font-mono text-[11px] tracking-widest text-slate uppercase">
        Vol. 1 — {dateline} — No fixed edition
      </div>
    </header>
  );
}
