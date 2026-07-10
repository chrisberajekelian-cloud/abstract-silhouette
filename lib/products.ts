// PLACEHOLDER PRODUCT DATA
// Shaped to mirror what Printify's API returns, so swapping this for a real
// Printify fetch later is a small change, not a rewrite.
// Once designs are uploaded to Printify and products are created there,
// replace this file with a fetch() call to Printify's Products API.

export type Product = {
  slug: string;
  collection: "shirts" | "hoodies" | "hats";
  name: string;
  price: number; // in USD
  description: string;
  colors: string[];
  sizes: string[];
  shapeClip: string; // stand-in "image" until real mockups exist
};

export const products: Product[] = [
  {
    slug: "signal-tee",
    collection: "shirts",
    name: "Signal Tee",
    price: 32,
    description:
      "Screen-printed on a heavyweight unisex tee. Front print, single color.",
    colors: ["Black", "Bone", "Signal Red"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    shapeClip: "polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)",
  },
  {
    slug: "dispatch-hoodie",
    collection: "hoodies",
    name: "Dispatch Hoodie",
    price: 58,
    description:
      "Heavyweight fleece pullover hoodie with a front chest print.",
    colors: ["Black", "Bone"],
    sizes: ["S", "M", "L", "XL", "2XL"],
    shapeClip: "circle(50% at 50% 50%)",
  },
  {
    slug: "silhouette-cap",
    collection: "hats",
    name: "Silhouette Cap",
    price: 28,
    description: "Structured 6-panel cap, embroidered front logo.",
    colors: ["Black", "Slate"],
    sizes: ["One size"],
    shapeClip: "polygon(20% 0%, 80% 0%, 100% 100%, 0% 100%)",
  },
];

export function getProductsByCollection(collection: string) {
  return products.filter((p) => p.collection === collection);
}

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}
