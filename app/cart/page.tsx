"use client";

import { useCart } from "@/lib/cart-context";

export default function CartPage() {
  const { items, removeItem, totalPrice } = useCart();

  return (
    <section className="mx-auto max-w-3xl px-6 py-16 w-full">
      <h1 className="font-display text-4xl font-extrabold uppercase">Cart</h1>

      {items.length === 0 ? (
        <p className="font-body text-slate mt-8 italic">
          Your cart is empty. Go find something in the collections.
        </p>
      ) : (
        <>
          <div className="mt-10">
            {items.map((item, i) => (
              <div
                key={i}
                className="rule flex items-center justify-between py-5 first:border-t-0"
              >
                <div>
                  <p className="font-display text-lg font-bold uppercase">
                    {item.name}
                  </p>
                  <p className="font-mono text-xs text-slate mt-1">
                    {item.color} / {item.size} × {item.quantity}
                  </p>
                </div>
                <div className="flex items-center gap-4">
                  <p className="font-mono">${item.price * item.quantity}</p>
                  <button
                    onClick={() => removeItem(i)}
                    className="font-mono text-xs uppercase tracking-widest text-slate hover:text-signal transition-colors"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>

          <div className="rule flex items-center justify-between py-6 mt-2">
            <p className="font-mono text-sm uppercase tracking-widest">
              Subtotal
            </p>
            <p className="font-mono text-xl">${totalPrice}</p>
          </div>

          <button
            disabled
            title="Checkout is coming in the next step, once Stripe is connected"
            className="mt-6 w-full font-mono text-xs uppercase tracking-widest border border-bone text-slate px-8 py-3 cursor-not-allowed"
          >
            Checkout — coming soon
          </button>
        </>
      )}
    </section>
  );
}
