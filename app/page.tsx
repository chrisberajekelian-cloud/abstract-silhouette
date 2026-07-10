import Link from "next/link";
import { products } from "@/lib/products";

const collections = [
  {
    tag: "DISPATCH — APPAREL / TEE",
    name: "Shirts",
    slug: "shirts",
    note: "Screen-printed, unisex fit.",
  },
  {
    tag: "DISPATCH — APPAREL / OUTER",
    name: "Hoodies",
    slug: "hoodies",
    note: "Heavyweight fleece, embroidered or printed.",
  },
  {
    tag: "DISPATCH — APPAREL / HEAD",
    name: "Hats",
    slug: "hats",
    note: "Structured caps, embroidered.",
  },
];

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="mx-auto max-w-6xl px-6 py-16 md:py-24 grid md:grid-cols-2 gap-12 items-center w-full">
        <div>
          <h1 className="font-display text-5xl md:text-6xl font-extrabold uppercase leading-[0.95] tracking-tight">
            Today,
            <br />
            rendered
            <br />
            <span className="text-signal">abstract.</span>
          </h1>
          <p className="mt-6 font-body text-lg text-slate max-w-md italic">
            Wearable dispatches — shapes and silhouettes pulled from the noise
            of the present, printed on shirts, hoodies, and hats.
          </p>
          <a
            href="#dispatches"
            className="inline-block mt-8 font-mono text-xs uppercase tracking-widest border border-ink px-5 py-3 hover:bg-ink hover:text-paper transition-colors"
          >
            Shop the drop →
          </a>
        </div>

        <div className="flex justify-center">
          <div
            className="morph-shape w-64 h-64 md:w-80 md:h-80 bg-ink"
            aria-hidden="true"
          />
        </div>
      </section>

      {/* Dispatch feed */}
      <section id="dispatches" className="rule mx-auto max-w-6xl px-6 w-full">
        <h2 className="sr-only">Collections</h2>
        {collections.map((c, i) => {
          const firstProduct = products.find((p) => p.collection === c.slug);
          return (
            <Link
              key={c.name}
              href={`/collections/${c.slug}`}
              className={`group flex flex-col md:flex-row md:items-center gap-6 py-10 ${
                i !== 0 ? "rule" : ""
              }`}
            >
              <div className="shrink-0 w-full md:w-40 aspect-square bg-bone/40 flex items-center justify-center overflow-hidden">
                <div
                  className="w-24 h-24 bg-ink transition-transform duration-500 group-hover:scale-110"
                  style={{ clipPath: firstProduct?.shapeClip }}
                />
              </div>
              <div className="flex-1">
                <p className="font-mono text-[11px] uppercase tracking-widest text-signal">
                  {c.tag}
                </p>
                <h3 className="font-display text-3xl font-bold uppercase mt-1">
                  {c.name}
                </h3>
                <p className="font-body text-slate mt-1">{c.note}</p>
              </div>
              <span className="font-mono text-xs uppercase tracking-widest text-slate group-hover:text-signal transition-colors">
                View collection →
              </span>
            </Link>
          );
        })}
      </section>
    </>
  );
}
