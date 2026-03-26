export type SelectedOption = {
  name: string;
  value: string;
};

export type ProductOption = {
  name: string;
  values: string[];
};

export type ProductVariant = {
  id: string;
  merchandiseId: string;
  sku: string;
  title: string;
  availableForSale: boolean;
  price: number;
  compareAtPrice?: number;
  selectedOptions: SelectedOption[];
  image?: string;
};

export type Product = {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  longDescription: string;
  price: number;
  compareAtPrice?: number;
  images: string[];
  collections: string[];
  options: ProductOption[];
  variants: ProductVariant[];
  material: string;
  details: string[];
  badge?: string;
  isNew?: boolean;
  isBestSeller?: boolean;
};

export type Collection = {
  id: string;
  slug: string;
  title: string;
  eyebrow: string;
  description: string;
  image: string;
  productSlugs: string[];
  featured?: boolean;
};

export type NavItem = {
  label: string;
  href: string;
};

export type TrustPoint = {
  title: string;
  description: string;
};

export type ProductSort = "featured" | "newest" | "price-asc" | "price-desc";
