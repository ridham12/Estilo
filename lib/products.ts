import type { Collection, Product } from "./types";

const img = (id: string, w = 1400, h = 1800) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&h=${h}&q=82`;

export const collections: Collection[] = [
  {
    slug: "metro-drop",
    title: "Metro Drop",
    mood: "Graphic layers for city heat.",
    description: "Fast streetwear essentials built around oversized tees, relaxed cargos, and night-commute outerwear.",
    accent: "#c9652b",
    image: img("photo-1515886657613-9f3515b0c78f", 1600, 1900),
    productSlugs: ["signal-oversized-tee", "route-cargo-trouser", "static-crop-jacket"]
  },
  {
    slug: "after-class",
    title: "After Class",
    mood: "Campus silhouettes after sunset.",
    description: "Soft knits, washed jerseys, and easy repeat pieces for weekday chaos and weekend plans.",
    accent: "#a9b388",
    image: img("photo-1529139574466-a303027c1d8b", 1600, 1900),
    productSlugs: ["archive-boxy-hoodie", "late-bell-knit-polo", "grounded-wide-denim"]
  },
  {
    slug: "night-market",
    title: "Night Market",
    mood: "Utility forms with street-level texture.",
    description: "Charcoal, graphite, and kinetic orange details across outerwear, vests, and sharp basics.",
    accent: "#96a3a9",
    image: img("photo-1602810318383-e386cc2a3ccf", 1600, 1900),
    productSlugs: ["underpass-utility-vest", "nocturne-nylon-shirt", "burnout-straight-pant"]
  }
];

export const products: Product[] = [
  {
    id: "p-001",
    slug: "signal-oversized-tee",
    name: "Signal Oversized Tee",
    collection: "Metro Drop",
    collectionSlug: "metro-drop",
    price: 899,
    compareAt: 1299,
    badge: "Fast Move",
    color: "Washed Black",
    accent: "#c9652b",
    fit: "Oversized drop shoulder",
    fabric: "240 GSM compact cotton",
    model: "Model is 5'10 wearing M",
    rating: 4.7,
    reviewCount: 214,
    sizes: ["XS", "S", "M", "L", "XL"],
    inventory: { XS: 11, S: 24, M: 31, L: 18, XL: 8 },
    tags: ["tee", "oversized", "graphic", "college", "black"],
    images: [
      { src: img("photo-1515886657613-9f3515b0c78f"), alt: "Model in oversized black streetwear tee" },
      { src: img("photo-1523398002811-999ca8dec234"), alt: "Close streetwear tee styling" }
    ],
    description: "A heavy cotton tee with a washed graphite base and small kinetic-orange ESTILO signal print.",
    details: ["Ribbed collar", "Cracked screen print", "Pre-shrunk finish", "Machine wash cold"],
    delivery: "Ships in 24 hours from the nearest metro hub."
  },
  {
    id: "p-002",
    slug: "route-cargo-trouser",
    name: "Route Cargo Trouser",
    collection: "Metro Drop",
    collectionSlug: "metro-drop",
    price: 1599,
    compareAt: 2199,
    badge: "Restocked",
    color: "Graphite Olive",
    accent: "#a9b388",
    fit: "Relaxed straight",
    fabric: "Cotton ripstop blend",
    model: "Model is 6'0 wearing 32",
    rating: 4.6,
    reviewCount: 148,
    sizes: ["28", "30", "32", "34", "36"],
    inventory: { "28": 7, "30": 14, "32": 25, "34": 17, "36": 5 },
    tags: ["cargo", "utility", "olive", "street", "bottoms"],
    images: [
      { src: img("photo-1516257984-b1b4d707412e"), alt: "Relaxed cargo trouser in an urban setting" },
      { src: img("photo-1503342217505-b0a15ec3261c"), alt: "Streetwear trousers styled with layered top" }
    ],
    description: "Utility trousers with compact cargo pockets, clean taper control, and enough ease for daily movement.",
    details: ["Adjustable waist tabs", "Six-pocket build", "Matte black hardware", "Reinforced knee panel"],
    delivery: "Free delivery over Rs. 1499 with 7-day exchange."
  },
  {
    id: "p-003",
    slug: "static-crop-jacket",
    name: "Static Crop Jacket",
    collection: "Metro Drop",
    collectionSlug: "metro-drop",
    price: 1899,
    compareAt: 2699,
    badge: "New Drop",
    color: "Charcoal",
    accent: "#c9652b",
    fit: "Cropped box fit",
    fabric: "Brushed twill shell",
    model: "Model is 5'8 wearing S",
    rating: 4.8,
    reviewCount: 92,
    sizes: ["XS", "S", "M", "L", "XL"],
    inventory: { XS: 4, S: 18, M: 21, L: 10, XL: 3 },
    tags: ["jacket", "cropped", "outerwear", "charcoal", "women"],
    images: [
      { src: img("photo-1496747611176-843222e1e57c"), alt: "Cropped charcoal jacket editorial streetwear" },
      { src: img("photo-1539109136881-3be0616acf4b"), alt: "Layered jacket fashion portrait" }
    ],
    description: "A short, structured jacket with a matte surface and hard-working zip details.",
    details: ["Double zip front", "Snap cuff", "Hidden phone pocket", "Lined sleeves"],
    delivery: "Ships in 24 hours, exchange pickup available in major cities."
  },
  {
    id: "p-004",
    slug: "archive-boxy-hoodie",
    name: "Archive Boxy Hoodie",
    collection: "After Class",
    collectionSlug: "after-class",
    price: 1499,
    compareAt: 1999,
    badge: "Campus Pick",
    color: "Ash Grey",
    accent: "#96a3a9",
    fit: "Boxy relaxed",
    fabric: "Fleece-backed cotton blend",
    model: "Model is 5'9 wearing M",
    rating: 4.9,
    reviewCount: 305,
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    inventory: { XS: 10, S: 33, M: 38, L: 26, XL: 12, XXL: 4 },
    tags: ["hoodie", "grey", "college", "minimal", "fleece"],
    images: [
      { src: img("photo-1551232864-3f0890e580d9"), alt: "Ash grey hoodie in editorial streetwear styling" },
      { src: img("photo-1529139574466-a303027c1d8b"), alt: "Youth streetwear hoodie portrait" }
    ],
    description: "A soft boxy hoodie with low-contrast archive branding and a compact hood profile.",
    details: ["Kangaroo pocket", "Rib hem", "Raised ink logo", "Soft inner fleece"],
    delivery: "Metro delivery in 2-3 days, prepaid orders dispatch first."
  },
  {
    id: "p-005",
    slug: "late-bell-knit-polo",
    name: "Late Bell Knit Polo",
    collection: "After Class",
    collectionSlug: "after-class",
    price: 1199,
    compareAt: 1699,
    color: "Dust Cream",
    accent: "#a9b388",
    fit: "Slim relaxed",
    fabric: "Ribbed viscose blend",
    model: "Model is 5'7 wearing S",
    rating: 4.5,
    reviewCount: 87,
    sizes: ["XS", "S", "M", "L"],
    inventory: { XS: 5, S: 19, M: 17, L: 6 },
    tags: ["polo", "knit", "minimal", "cream", "top"],
    images: [
      { src: img("photo-1581044777550-4cfa60707c03"), alt: "Minimal knit polo fashion editorial" },
      { src: img("photo-1503342217505-b0a15ec3261c"), alt: "Textured knit top street style" }
    ],
    description: "A clean ribbed polo that sits between campus casual and low-effort evening fit.",
    details: ["Soft rib texture", "Open collar", "Cropped hem", "Shape-retention knit"],
    delivery: "Ships in 24 hours with size exchange support."
  },
  {
    id: "p-006",
    slug: "grounded-wide-denim",
    name: "Grounded Wide Denim",
    collection: "After Class",
    collectionSlug: "after-class",
    price: 1799,
    compareAt: 2499,
    badge: "Limited Wash",
    color: "Faded Indigo",
    accent: "#96a3a9",
    fit: "Wide leg",
    fabric: "13 oz cotton denim",
    model: "Model is 5'11 wearing 32",
    rating: 4.6,
    reviewCount: 173,
    sizes: ["28", "30", "32", "34", "36"],
    inventory: { "28": 8, "30": 21, "32": 19, "34": 13, "36": 2 },
    tags: ["denim", "wide", "jeans", "indigo", "bottoms"],
    images: [
      { src: img("photo-1541099649105-f69ad21f3246"), alt: "Wide denim in streetwear styling" },
      { src: img("photo-1520975916090-3105956dac38"), alt: "Denim detail and layered streetwear look" }
    ],
    description: "Wide denim with a lived-in wash, sharp top block, and enough volume for chunky sneakers.",
    details: ["Five-pocket build", "Enzyme wash", "YKK zip fly", "Chain stitch hem"],
    delivery: "Free delivery over Rs. 1499 with 7-day exchange."
  },
  {
    id: "p-007",
    slug: "underpass-utility-vest",
    name: "Underpass Utility Vest",
    collection: "Night Market",
    collectionSlug: "night-market",
    price: 1399,
    compareAt: 1899,
    badge: "Drop Alert",
    color: "Matte Black",
    accent: "#c9652b",
    fit: "Layer-ready regular",
    fabric: "Nylon canvas",
    model: "Model is 5'10 wearing M",
    rating: 4.7,
    reviewCount: 126,
    sizes: ["S", "M", "L", "XL"],
    inventory: { S: 12, M: 22, L: 16, XL: 5 },
    tags: ["vest", "utility", "black", "layer", "night"],
    images: [
      { src: img("photo-1602810318383-e386cc2a3ccf"), alt: "Black utility vest in night market inspired styling" },
      { src: img("photo-1516762689617-e1cffcef479d"), alt: "Layered black streetwear editorial portrait" }
    ],
    description: "A light utility vest with enough pocketing for daily carry and a sharp matte finish.",
    details: ["Four front pockets", "Internal zip pocket", "Lightweight mesh lining", "Adjustable hem"],
    delivery: "Ships in 24 hours from the nearest metro hub."
  },
  {
    id: "p-008",
    slug: "nocturne-nylon-shirt",
    name: "Nocturne Nylon Shirt",
    collection: "Night Market",
    collectionSlug: "night-market",
    price: 1299,
    compareAt: 1799,
    color: "Steel Blue",
    accent: "#96a3a9",
    fit: "Relaxed camp collar",
    fabric: "Crisp nylon poplin",
    model: "Model is 6'1 wearing L",
    rating: 4.4,
    reviewCount: 74,
    sizes: ["S", "M", "L", "XL"],
    inventory: { S: 9, M: 15, L: 14, XL: 4 },
    tags: ["shirt", "nylon", "blue", "camp", "summer"],
    images: [
      { src: img("photo-1506629905607-d405d7d3b0d2"), alt: "Nylon shirt urban editorial look" },
      { src: img("photo-1523398002811-999ca8dec234"), alt: "Layered shirt street style detail" }
    ],
    description: "A crisp camp-collar shirt with subtle sheen and easy airflow for hot city nights.",
    details: ["Snap front", "Vent side seams", "Hidden chest pocket", "Quick-dry finish"],
    delivery: "Metro delivery in 2-3 days, prepaid orders dispatch first."
  },
  {
    id: "p-009",
    slug: "burnout-straight-pant",
    name: "Burnout Straight Pant",
    collection: "Night Market",
    collectionSlug: "night-market",
    price: 1499,
    compareAt: 2099,
    badge: "Low Stock",
    color: "Coal Brown",
    accent: "#c9652b",
    fit: "Straight relaxed",
    fabric: "Brushed cotton twill",
    model: "Model is 5'9 wearing 30",
    rating: 4.8,
    reviewCount: 99,
    sizes: ["28", "30", "32", "34", "36"],
    inventory: { "28": 3, "30": 6, "32": 9, "34": 4, "36": 1 },
    tags: ["pant", "straight", "brown", "twill", "bottoms"],
    images: [
      { src: img("photo-1539109136881-3be0616acf4b"), alt: "Straight brown pant styled with charcoal layers" },
      { src: img("photo-1602810318383-e386cc2a3ccf"), alt: "Night streetwear pants editorial angle" }
    ],
    description: "A straight pant with a deep coal-brown wash, clean drape, and durable pocketing.",
    details: ["Internal drawcord", "Deep side pockets", "Twill tape trim", "Garment washed"],
    delivery: "Free delivery over Rs. 1499 with 7-day exchange."
  }
];

export const featuredSlugs = ["signal-oversized-tee", "route-cargo-trouser", "static-crop-jacket", "archive-boxy-hoodie"];
export const trendingSlugs = ["archive-boxy-hoodie", "grounded-wide-denim", "underpass-utility-vest", "signal-oversized-tee"];

export function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductById(id: string) {
  return products.find((product) => product.id === id);
}

export function getCollection(slug: string) {
  return collections.find((collection) => collection.slug === slug);
}

export function getProductsByCollection(slug: string) {
  return products.filter((product) => product.collectionSlug === slug);
}

export function getProductsBySlugs(slugs: string[]) {
  const bySlug = new Map(products.map((product) => [product.slug, product]));
  return slugs.map((slug) => bySlug.get(slug)).filter(Boolean) as Product[];
}

export function getRelatedProducts(product: Product) {
  return products
    .filter((item) => item.id !== product.id)
    .map((item) => {
      const sharedTags = item.tags.filter((tag) => product.tags.includes(tag)).length;
      const sameCollection = item.collectionSlug === product.collectionSlug ? 3 : 0;
      return { item, score: sharedTags + sameCollection + item.rating / 10 };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 4)
    .map(({ item }) => item);
}
