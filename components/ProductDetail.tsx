"use client";

import { useState } from "react";
import { useCart } from "@/lib/cart-context";
import type { Product } from "@/lib/products";

export default function ProductDetail({ product }: { product: Product }) {
  const [color, setColor] = useState(product.colors[0]);
  const [size, setSize] = useState(product.sizes[0]);
  const [justAdded, setJustAdded] = useState(false);
  const { addItem } = useCart();

  function handleAddToCart() {
    addItem({
      slug: product.slug,
      name: product.name,
      price: product.price,
      color,
      size,
      quantity: 1,
    });
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  }

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 w-full grid md:grid-cols-2 gap-12">
      <div className="aspect-square bg-bone/40 flex items-center justify-center">
        <div
          className="w-40 h-40 bg-ink"
          style={{ clipPath: product.shapeClip }}
        />
      </div>

      <div>
        <p className="font-mono text-[11px] uppercase tracking-widest text-signal">
          {product.collection}
        </p>
        <h1 className="font-display text-4xl font-extrabold uppercase mt-1">
          {product.name}
        </h1>
        <p className="font-mono text-xl mt-2">${product.price}</p>
        <p className="font-body text-slate mt-4">{product.description}</p>

        <div className="mt-8">
          <p className="font-mono text-xs uppercase tracking-widest text-slate mb-2">
            Color
          </p>
          <div className="flex gap-2 flex-wrap">
            {product.colors.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={`font-mono text-xs uppercase tracking-widest px-4 py-2 border transition-colors ${
                  color === c
                    ? "border-ink bg-ink text-paper"
                    : "border-bone text-slate hover:border-ink"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-6">
          <p className="font-mono text-xs uppercase tracking-widest text-slate mb-2">
            Size
          </p>
          <div className="flex gap-2 flex-wrap">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`font-mono text-xs uppercase tracking-widest px-4 py-2 border transition-colors ${
                  size === s
                    ? "border-ink bg-ink text-paper"
                    : "border-bone text-slate hover:border-ink"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleAddToCart}
          className="mt-10 w-full md:w-auto font-mono text-xs uppercase tracking-widest border border-ink px-8 py-3 hover:bg-ink hover:text-paper transition-colors"
        >
          {justAdded ? "Added ✓" : "Add to cart"}
        </button>
      </div>
    </section>
  );
}
