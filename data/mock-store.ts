import type { Collection, NavItem, Product, ProductOption, ProductVariant, TrustPoint } from "@/types/store";

export const brand = {
  name: "Aurelle",
  tagline: "Quiet luxury for the modern wardrobe"
};

export const navigation: NavItem[] = [
  { label: "New Arrivals", href: "/collections/new-arrivals" },
  { label: "Dresses", href: "/collections/dresses" },
  { label: "Sets", href: "/collections/sets" },
  { label: "Tops", href: "/collections/tops" },
  { label: "Sale", href: "/collections/sale" }
];

export const trustPoints: TrustPoint[] = [
  {
    title: "Refined Fabrication",
    description: "Thoughtful blends, soft structure, and elevated drape."
  },
  {
    title: "Small-Batch Styling",
    description: "Tightly edited drops designed to feel exclusive, not excessive."
  },
  {
    title: "Fast Concierge Shipping",
    description: "Dispatch in 24 hours with easy returns across core markets."
  }
];

function fashionImage(id: string) {
  return `https://images.unsplash.com/${id}?auto=format&fit=crop&w=1200&h=1500&q=80`;
}

type VariantConfig = {
  productId: string;
  slug: string;
  images: string[];
  price: number;
  compareAtPrice?: number;
  options: ProductOption[];
};

function buildVariants({ productId, slug, images, price, compareAtPrice, options }: VariantConfig): ProductVariant[] {
  const [firstOption, secondOption] = options;
  const firstValues = firstOption?.values ?? ["Default"];
  const secondValues = secondOption?.values ?? ["One Size"];

  return firstValues.flatMap((firstValue, firstIndex) =>
    secondValues.map((secondValue, secondIndex) => {
      const id = `${productId}_${firstValue.toLowerCase().replace(/\s+/g, "-")}_${secondValue.toLowerCase()}`;

      return {
        id,
        merchandiseId: `mock_${id}`,
        sku: `${slug}-${firstIndex + 1}${secondIndex + 1}`.toUpperCase(),
        title: `${firstValue} / ${secondValue}`,
        availableForSale: true,
        price,
        compareAtPrice,
        image: images[firstIndex % images.length],
        selectedOptions: [
          { name: firstOption?.name ?? "Style", value: firstValue },
          { name: secondOption?.name ?? "Size", value: secondValue }
        ]
      };
    })
  );
}

function product(config: Omit<Product, "variants">): Product {
  return {
    ...config,
    variants: buildVariants({
      productId: config.id,
      slug: config.slug,
      images: config.images,
      price: config.price,
      compareAtPrice: config.compareAtPrice,
      options: config.options
    })
  };
}

export const products: Product[] = [
  product({
    id: "prod_01",
    slug: "seraphine-silk-maxi",
    title: "Seraphine Silk Maxi Dress",
    subtitle: "Fluid satin silhouette with a softly sculpted neckline.",
    description: "A floor-grazing evening dress cut for graceful movement and an understated statement.",
    longDescription:
      "The Seraphine is our signature event dress: bias-cut for soft movement, framed with a clean neckline, and finished with a whisper-light sheen that reads polished from day receptions to late dinners.",
    price: 328,
    images: [
      fashionImage("photo-1515886657613-9f3515b0c78f"),
      fashionImage("photo-1529139574466-a303027c1d8b"),
      fashionImage("photo-1496747611176-843222e1e57c")
    ],
    collections: ["all", "featured", "dresses", "best-sellers"],
    options: [
      { name: "Color", values: ["Ivory", "Soft Mocha", "Black"] },
      { name: "Size", values: ["XS", "S", "M", "L"] }
    ],
    material: "Sandwashed silk blend",
    details: ["Invisible side zip", "Bias-cut body", "Fully lined"],
    badge: "Best seller",
    isBestSeller: true
  }),
  product({
    id: "prod_02",
    slug: "luna-column-dress",
    title: "Luna Column Dress",
    subtitle: "Minimal column shape with a clean open back.",
    description: "A sleek event-ready dress designed to feel modern, lean, and timeless.",
    longDescription:
      "The Luna balances sharp restraint with softness. Its elongated column silhouette creates an editorial line, while the open back and matte finish keep the look refined rather than overt.",
    price: 294,
    images: [
      fashionImage("photo-1483985988355-763728e1935b"),
      fashionImage("photo-1495385794356-15371f348c31"),
      fashionImage("photo-1487412720507-e7ab37603c6f")
    ],
    collections: ["all", "dresses", "new-arrivals"],
    options: [
      { name: "Color", values: ["Bone", "Soft Black"] },
      { name: "Size", values: ["XS", "S", "M", "L"] }
    ],
    material: "Structured crepe",
    details: ["Open back detail", "Back slit", "Tailored fit"],
    badge: "New season",
    isNew: true
  }),
  product({
    id: "prod_03",
    slug: "camille-tailored-set",
    title: "Camille Tailored Set",
    subtitle: "Relaxed blazer and short set with polished balance.",
    description: "A versatile co-ord that moves from daytime appointments to dinner reservations.",
    longDescription:
      "The Camille set is designed for the woman who wants effortless structure. A softly tailored blazer pairs with clean shorts for a look that feels directional, warm-weather ready, and endlessly styleable as separates.",
    price: 276,
    images: [
      fashionImage("photo-1492707892479-7bc8d5a4ee93"),
      fashionImage("photo-1495385794356-15371f348c31"),
      fashionImage("photo-1483985988355-763728e1935b")
    ],
    collections: ["all", "sets", "featured", "best-sellers"],
    options: [
      { name: "Color", values: ["Oat", "Stone"] },
      { name: "Size", values: ["XS", "S", "M", "L"] }
    ],
    material: "Italian suiting twill",
    details: ["Soft-shoulder blazer", "High-rise short", "Sold as a set"],
    isBestSeller: true
  }),
  product({
    id: "prod_04",
    slug: "celine-knit-set",
    title: "Celine Knit Set",
    subtitle: "Soft ribbed knit with an elevated lounge-to-city feel.",
    description: "A premium knit pairing designed for easy layering and polished comfort.",
    longDescription:
      "The Celine is the answer to refined off-duty dressing. Its soft rib knit skims the body without clinging, while the tonal palette keeps the set looking intentional and elevated.",
    price: 218,
    images: [
      fashionImage("photo-1509631179647-0177331693ae"),
      fashionImage("photo-1515886657613-9f3515b0c78f"),
      fashionImage("photo-1496747611176-843222e1e57c")
    ],
    collections: ["all", "sets", "new-arrivals"],
    options: [
      { name: "Color", values: ["Sand", "Espresso"] },
      { name: "Size", values: ["XS", "S", "M", "L"] }
    ],
    material: "Fine rib viscose knit",
    details: ["Stretch comfort", "Layering-friendly weight", "Sold as a set"],
    isNew: true
  }),
  product({
    id: "prod_05",
    slug: "noa-drape-top",
    title: "Noa Drape Top",
    subtitle: "Soft sculptural neckline with a close, clean fit.",
    description: "An elegant top designed to anchor tailored trousers, skirts, or denim.",
    longDescription:
      "The Noa top brings a softly draped neckline to a pared-back base layer. Lightweight yet polished, it is the kind of piece that sharpens a capsule wardrobe without demanding attention.",
    price: 118,
    images: [
      fashionImage("photo-1487412720507-e7ab37603c6f"),
      fashionImage("photo-1508214751196-bcfd4ca60f91"),
      fashionImage("photo-1529139574466-a303027c1d8b")
    ],
    collections: ["all", "tops", "featured"],
    options: [
      { name: "Color", values: ["Cream", "Black", "Olive Taupe"] },
      { name: "Size", values: ["XS", "S", "M", "L"] }
    ],
    material: "Stretch jersey",
    details: ["Double-layer front", "Soft drape neckline", "Day-to-night staple"]
  }),
  product({
    id: "prod_06",
    slug: "eve-satin-blouse",
    title: "Eve Satin Blouse",
    subtitle: "Glossy finish with an easy fluid sleeve.",
    description: "A wardrobe blouse with enough sheen to elevate even the simplest styling.",
    longDescription:
      "The Eve blouse is our answer to understated occasion dressing. Cut with a fluid sleeve and clean placket, it transitions easily from office tailoring to evening separates.",
    price: 164,
    compareAtPrice: 198,
    images: [
      fashionImage("photo-1496747611176-843222e1e57c"),
      fashionImage("photo-1508214751196-bcfd4ca60f91"),
      fashionImage("photo-1487412720507-e7ab37603c6f")
    ],
    collections: ["all", "tops", "sale"],
    options: [
      { name: "Color", values: ["Champagne", "Ink"] },
      { name: "Size", values: ["XS", "S", "M", "L"] }
    ],
    material: "Satin twill",
    details: ["Covered placket", "Soft sheen", "Relaxed sleeve"],
    badge: "Sale"
  }),
  product({
    id: "prod_07",
    slug: "amira-pleated-dress",
    title: "Amira Pleated Dress",
    subtitle: "Knife pleats and a narrow tie waist for refined movement.",
    description: "A graceful midi designed for polished day events, travel, and evenings out.",
    longDescription:
      "The Amira dress moves beautifully and packs easily, making it a reliable piece for elegant dressing on the go. Fine pleats add dimension while the tie waist gives just enough definition.",
    price: 242,
    images: [
      fashionImage("photo-1495385794356-15371f348c31"),
      fashionImage("photo-1483985988355-763728e1935b"),
      fashionImage("photo-1492707892479-7bc8d5a4ee93")
    ],
    collections: ["all", "dresses", "new-arrivals", "best-sellers"],
    options: [
      { name: "Color", values: ["Clay Rose", "Ivory"] },
      { name: "Size", values: ["XS", "S", "M", "L"] }
    ],
    material: "Lightweight pleated georgette",
    details: ["Midi length", "Removable waist tie", "Lined body"],
    isNew: true,
    isBestSeller: true
  }),
  product({
    id: "prod_08",
    slug: "sienne-bias-skirt-set",
    title: "Sienne Bias Skirt Set",
    subtitle: "Coordinated camisole and bias skirt in a soft neutral gloss.",
    description: "A modern evening pairing that feels elegant, simple, and easy to style apart.",
    longDescription:
      "The Sienne set offers quiet glamour without excess. The bias skirt falls cleanly through the body, while the matching camisole creates a finished look that still leaves room for personal styling.",
    price: 196,
    compareAtPrice: 248,
    images: [
      fashionImage("photo-1509631179647-0177331693ae"),
      fashionImage("photo-1492707892479-7bc8d5a4ee93"),
      fashionImage("photo-1496747611176-843222e1e57c")
    ],
    collections: ["all", "sets", "sale"],
    options: [
      { name: "Color", values: ["Pearl", "Bronze"] },
      { name: "Size", values: ["XS", "S", "M", "L"] }
    ],
    material: "Satin-back crepe",
    details: ["Two-piece styling", "Bias skirt shape", "Soft sheen"],
    badge: "Limited price"
  })
];

export const collections: Collection[] = [
  {
    id: "col_all",
    slug: "all",
    title: "Shop All",
    eyebrow: "The Collection",
    description: "An edited wardrobe of dresses, tops, and tailored sets designed with clean lines, soft neutrals, and elevated ease.",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1600&q=80",
    productSlugs: products.map((productItem) => productItem.slug)
  },
  {
    id: "col_featured",
    slug: "featured",
    title: "Featured Collection",
    eyebrow: "The Editorial Edit",
    description: "A client-facing mix of elevated silhouettes styled to feel polished from the first glance.",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1600&q=80",
    productSlugs: products.filter((productItem) => productItem.collections.includes("featured")).map((productItem) => productItem.slug),
    featured: true
  },
  {
    id: "col_new",
    slug: "new-arrivals",
    title: "New Arrivals",
    eyebrow: "Just Landed",
    description: "Fresh silhouettes with a soft modern attitude, designed for a refined wardrobe reset.",
    image: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=1600&q=80",
    productSlugs: products.filter((productItem) => productItem.collections.includes("new-arrivals")).map((productItem) => productItem.slug),
    featured: true
  },
  {
    id: "col_best",
    slug: "best-sellers",
    title: "Best Sellers",
    eyebrow: "Client Favorites",
    description: "The signature pieces our customers return to season after season for their polished simplicity.",
    image: "https://images.unsplash.com/photo-1495385794356-15371f348c31?auto=format&fit=crop&w=1600&q=80",
    productSlugs: products.filter((productItem) => productItem.collections.includes("best-sellers")).map((productItem) => productItem.slug),
    featured: true
  },
  {
    id: "col_dresses",
    slug: "dresses",
    title: "Dresses",
    eyebrow: "Modern Occasionwear",
    description: "Elegant shapes, premium drape, and quiet statement pieces for every invitation.",
    image: "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=1600&q=80",
    productSlugs: products.filter((productItem) => productItem.collections.includes("dresses")).map((productItem) => productItem.slug)
  },
  {
    id: "col_sets",
    slug: "sets",
    title: "Sets",
    eyebrow: "Effortless Pairings",
    description: "Co-ords and knit pairings designed to feel considered, coordinated, and easy to wear.",
    image: "https://images.unsplash.com/photo-1512436991641-6745cdb1723f?auto=format&fit=crop&w=1600&q=80",
    productSlugs: products.filter((productItem) => productItem.collections.includes("sets")).map((productItem) => productItem.slug)
  },
  {
    id: "col_tops",
    slug: "tops",
    title: "Tops",
    eyebrow: "Soft Structure",
    description: "Clean foundation pieces that pair easily with tailoring, denim, and elevated evening separates.",
    image: "https://images.unsplash.com/photo-1508214751196-bcfd4ca60f91?auto=format&fit=crop&w=1600&q=80",
    productSlugs: products.filter((productItem) => productItem.collections.includes("tops")).map((productItem) => productItem.slug)
  },
  {
    id: "col_sale",
    slug: "sale",
    title: "Sale",
    eyebrow: "A Rare Reduction",
    description: "A select group of pieces offered at a temporary price, without compromising the overall luxury feel.",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1600&q=80",
    productSlugs: products.filter((productItem) => productItem.collections.includes("sale")).map((productItem) => productItem.slug)
  }
];
