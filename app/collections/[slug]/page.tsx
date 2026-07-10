import Link from "next/link";
import { notFound } from "next/navigation";
import { getProductsByCollection } from "@/lib/products";

const titles: Record<string, string> = {
  shirts: "Shirts",
  hoodies: "Hoodies",
  hats: "Hats",
};

export default async function CollectionPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const title = titles[slug];
  if (!title) notFound();

  const items = getProductsByCollection(slug);

  return (
    <section className="mx-auto max-w-6xl px-6 py-16 w-full">
      <p className="font-mono text-[11px] uppercase tracking-widest text-signal">
        Collection
      </p>
      <h1 className="font-display text-5xl font-extrabold uppercase mt-1">
        {title}
      </h1>

      {items.length === 0 ? (
        <p className="font-body text-slate mt-8 italic">
          No pieces published in this collection yet — check back soon.
        </p>
      ) : (
        <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-8 mt-10">
          {items.map((p) => (
            <Link
              key={p.slug}
              href={`/products/${p.slug}`}
              className="group block"
            >
              <div className="aspect-square bg-bone/40 flex items-center justify-center overflow-hidden">
                <div
                  className="w-20 h-20 bg-ink transition-transform duration-500 group-hover:scale-110"
                  style={{ clipPath: p.shapeClip }}
                />
              </div>
              <h3 className="font-display text-xl font-bold uppercase mt-3">
                {p.name}
              </h3>
              <p className="font-mono text-sm text-slate mt-1">${p.price}</p>
            </Link>
          ))}
        </div>
      )}
    </section>
  );
}
