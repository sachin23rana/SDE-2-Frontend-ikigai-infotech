import { Product } from "./types";

interface DummyProduct {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  thumbnail: string;
  images: string[];
}

interface DummyResponse {
  products: DummyProduct[];
  total: number;
  skip: number;
  limit: number;
}

// Fashion-relevant categories from DummyJSON
const FASHION_CATEGORIES = [
  "mens-shirts",
  "womens-dresses",
  "womens-bags",
  "mens-shoes",
  "womens-shoes",
  "sunglasses",
  "womens-jewellery",
  "tops",
];

const CATEGORY_MAP: Record<string, { category: string; subcategory: string; gender: string }> = {
  "mens-shirts":    { category: "Ready-to-Wear", subcategory: "Shirts",    gender: "Men" },
  "womens-dresses": { category: "Ready-to-Wear", subcategory: "Dresses",   gender: "Women" },
  "tops":           { category: "Ready-to-Wear", subcategory: "Tops",      gender: "Women" },
  "mens-shoes":     { category: "Accessories",   subcategory: "Shoes",     gender: "Men" },
  "womens-shoes":   { category: "Accessories",   subcategory: "Shoes",     gender: "Women" },
  "womens-bags":    { category: "Accessories",   subcategory: "Bags",      gender: "Women" },
  "womens-jewellery": { category: "Accessories", subcategory: "Jewellery", gender: "Women" },
  "sunglasses":     { category: "Accessories",   subcategory: "Eyewear",   gender: "Unisex" },
};

const BADGE_THRESHOLDS = (rating: number, discount: number): string | undefined => {
  if (rating >= 4.8) return "TOP RATED";
  if (discount >= 15) return "SALE";
  return undefined;
};

// Scale DummyJSON prices to luxury-level pricing
const luxuryPrice = (price: number): number => Math.round(price * 8 / 5) * 5;

function mapToProduct(item: DummyProduct): Product {
  const mapped = CATEGORY_MAP[item.category] ?? {
    category: "Ready-to-Wear",
    subcategory: item.category,
    gender: "Unisex",
  };

  return {
    id: item.id.toString(),
    name: item.title,
    brand: item.brand ?? "LUXE EDITORIAL",
    category: mapped.category,
    subcategory: mapped.subcategory,
    gender: mapped.gender ?? "Unisex",
    price: luxuryPrice(item.price),
    originalPrice:
      item.discountPercentage > 0
        ? luxuryPrice(item.price / (1 - item.discountPercentage / 100))
        : undefined,
    description: item.description,
    badge: BADGE_THRESHOLDS(item.rating, item.discountPercentage),
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [{ name: "Classic", hex: "#1a1a1a" }],
    images: item.images.length ? item.images : [item.thumbnail],
    material: "Premium Quality",
    inStock: item.stock > 0,
    featured: item.rating >= 4.7,
    isNew: item.id > 170,
    rating: Math.round(item.rating * 10) / 10,
    reviews: item.stock * 8,
  };
}

/** Fetch products from all fashion categories, deduplicated */
export async function fetchFashionProducts(): Promise<Product[]> {
  const results = await Promise.allSettled(
    FASHION_CATEGORIES.map((cat) =>
      fetch(`https://dummyjson.com/products/category/${cat}?limit=10`)
        .then((r) => r.json() as Promise<DummyResponse>)
        .then((d) => d.products.map(mapToProduct))
    )
  );

  const all: Product[] = [];
  const seen = new Set<string>();
  for (const r of results) {
    if (r.status === "fulfilled") {
      for (const p of r.value) {
        if (!seen.has(p.id)) {
          seen.add(p.id);
          all.push(p);
        }
      }
    }
  }
  return all;
}

/** Fetch a single product by id */
export async function fetchProduct(id: string): Promise<Product | null> {
  const res = await fetch(`https://dummyjson.com/products/${id}`);
  if (!res.ok) return null;
  const item: DummyProduct = await res.json();
  return mapToProduct(item);
}

/** Fetch featured products (high rating) */
export async function fetchFeaturedProducts(): Promise<Product[]> {
  const all = await fetchFashionProducts();
  return all.filter((p) => p.featured).slice(0, 3);
}

/** Fetch new arrivals */
export async function fetchNewArrivals(): Promise<Product[]> {
  const all = await fetchFashionProducts();
  return all.filter((p) => p.isNew).slice(0, 4);
}

const REVERSE_CATEGORY_MAP: Record<string, string> = {
  Shirts:    "mens-shirts",
  Dresses:   "womens-dresses",
  Tops:      "tops",
  Shoes:     "mens-shoes",
  Bags:      "womens-bags",
  Jewellery: "womens-jewellery",
  Eyewear:   "sunglasses",
};

/** Fetch related products by subcategory, excluding a given id */
export async function fetchRelatedProducts(subcategory: string, excludeId: string): Promise<Product[]> {
  const cat = REVERSE_CATEGORY_MAP[subcategory] ?? "mens-shirts";
  const res = await fetch(`https://dummyjson.com/products/category/${cat}?limit=8`);
  if (!res.ok) return [];
  const data: DummyResponse = await res.json();
  return data.products
    .map(mapToProduct)
    .filter((p) => p.id !== excludeId)
    .slice(0, 4);
}
