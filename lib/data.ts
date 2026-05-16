import { Product } from "./types";

export const products: Product[] = [
  {
    id: "1",
    name: "Architectural Wool Overcoat",
    brand: "LUXE EDITORIAL",
    category: "Ready-to-Wear",
    subcategory: "Outerwear",
    price: 2850,
    description:
      "Crafted from ultra-fine Italian virgin wool, this structured overcoat features a dramatic silhouette with internal indigo-silk lining. A testament to luxury minimalism and avant-garde tailoring.",
    badge: "LIMITED EDITION",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Obsidian Black", hex: "#1a1a2e" },
      { name: "Midnight Navy", hex: "#4a4a8a" },
      { name: "Charcoal", hex: "#4a4a4a" },
    ],
    images: [
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80",
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80",
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    ],
    material: "98% Virgin Wool, 2% Cashmere",
    inStock: true,
    featured: true,
    isNew: true,
    rating: 4.9,
    reviews: 48,
  },
  {
    id: "2",
    name: "Structured Wool Blazer",
    brand: "LUXE EDITORIAL",
    category: "Ready-to-Wear",
    subcategory: "Tailoring",
    price: 1250,
    description:
      "A precisely tailored blazer in fine Italian wool. Clean lines and thoughtful construction make this an enduring wardrobe essential.",
    badge: "NEW ARRIVAL",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Ash Grey", hex: "#8a8a8a" },
      { name: "Ivory", hex: "#f5f5f0" },
      { name: "Obsidian", hex: "#1a1a1a" },
    ],
    images: [
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4e0e?w=800&q=80",
      "https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80",
      "https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=800&q=80",
    ],
    material: "100% Italian Wool",
    inStock: true,
    featured: true,
    isNew: true,
    rating: 4.8,
    reviews: 92,
  },
  {
    id: "3",
    name: "Draped Silk Mid-Dress",
    brand: "ATELIER V",
    category: "Ready-to-Wear",
    subcategory: "Dresses",
    price: 890,
    description:
      "An ethereal silk dress that moves with effortless grace. Bias-cut to perfection with a fluid drape that flatters every silhouette.",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Champagne", hex: "#f7e7ce" },
      { name: "Blush", hex: "#f4c2c2" },
      { name: "Onyx", hex: "#1a1a1a" },
    ],
    images: [
      "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80",
      "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?w=800&q=80",
    ],
    material: "100% Silk Charmeuse",
    inStock: true,
    featured: true,
    rating: 4.7,
    reviews: 63,
  },
  {
    id: "4",
    name: "Tailored Linen Trousers",
    brand: "MINIMALIST CO.",
    category: "Ready-to-Wear",
    subcategory: "Trousers",
    price: 450,
    badge: "SUSTAINABLE",
    description:
      "Wide-leg linen trousers with a high-rise waist. Crafted from certified organic Belgian linen in a relaxed yet refined silhouette.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Natural Linen", hex: "#d4c9a8" },
      { name: "Stone", hex: "#9e9689" },
      { name: "Black", hex: "#1a1a1a" },
    ],
    images: [
      "https://images.unsplash.com/photo-1591369822096-ffd140ec948f?w=800&q=80",
      "https://images.unsplash.com/photo-1594938298603-c8148c4b4e0e?w=800&q=80",
    ],
    material: "100% Organic Belgian Linen",
    inStock: true,
    rating: 4.6,
    reviews: 115,
  },
  {
    id: "5",
    name: "Cashmere Mock-Neck",
    brand: "LUXE EDITORIAL",
    category: "Ready-to-Wear",
    subcategory: "Knitwear",
    price: 620,
    description:
      "A luxuriously soft cashmere mock-neck in a relaxed, oversized silhouette. Knitted from Grade-A Mongolian cashmere for unmatched warmth and texture.",
    badge: "NEW ARRIVAL",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Indigo", hex: "#4b6cb7" },
      { name: "Oatmeal", hex: "#d4c5a9" },
      { name: "Black", hex: "#1a1a1a" },
    ],
    images: [
      "https://images.unsplash.com/photo-1576871337622-98d48d1cf531?w=800&q=80",
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",
    ],
    material: "100% Grade-A Mongolian Cashmere",
    inStock: true,
    featured: true,
    rating: 4.9,
    reviews: 201,
  },
  {
    id: "6",
    name: "Sculpted Leather Trench",
    brand: "LUXE EDITORIAL",
    category: "Ready-to-Wear",
    subcategory: "Outerwear",
    price: 2800,
    description:
      "A statement piece in full-grain Italian leather. This architectural trench coat redefines luxury outerwear with its sculptural collar and precision-cut silhouette.",
    badge: "LIMITED EDITION",
    sizes: ["XS", "S", "M", "L"],
    colors: [
      { name: "Midnight Black", hex: "#0d0d0d" },
      { name: "Cognac", hex: "#9a4a20" },
    ],
    images: [
      "https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80",
      "https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=800&q=80",
    ],
    material: "100% Full-Grain Italian Leather",
    inStock: true,
    rating: 4.8,
    reviews: 34,
  },
  {
    id: "7",
    name: "Classic Poplin Shirt",
    brand: "MINIMALIST CO.",
    category: "Ready-to-Wear",
    subcategory: "Shirts",
    price: 320,
    description:
      "An impeccably crafted dress shirt in Egyptian cotton poplin. Clean, crisp, and timeless — the perfect foundation for any outfit.",
    sizes: ["XS", "S", "M", "L", "XL", "XXL"],
    colors: [
      { name: "Crisp White", hex: "#f5f5f5" },
      { name: "Pale Blue", hex: "#d4e5f7" },
      { name: "Ecru", hex: "#f0e9d6" },
    ],
    images: [
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80",
      "https://images.unsplash.com/photo-1620799139834-6b8f844fbe61?w=800&q=80",
    ],
    material: "100% Egyptian Cotton Poplin",
    inStock: true,
    rating: 4.7,
    reviews: 445,
  },
  {
    id: "8",
    name: "Signature Wool Overcoat",
    brand: "LUXE EDITORIAL",
    category: "Ready-to-Wear",
    subcategory: "Outerwear",
    price: 1250,
    description:
      "A signature overcoat that defines the season. Double-faced wool in a classic long silhouette with hidden button closure and deep side pockets.",
    sizes: ["S", "M", "L", "XL"],
    colors: [
      { name: "Onyx", hex: "#1a1a1a" },
      { name: "Camel", hex: "#c19a6b" },
    ],
    images: [
      "https://images.unsplash.com/photo-1544022613-e87ca75a784a?w=800&q=80",
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
    ],
    material: "100% Double-Faced Wool",
    inStock: true,
    rating: 4.9,
    reviews: 78,
  },
  {
    id: "9",
    name: "Monolith Leather Tote",
    brand: "ATELIER V",
    category: "Accessories",
    subcategory: "Bags",
    price: 890,
    description:
      "An architectural leather tote with a structured silhouette. Crafted from full-grain calfskin with polished gold hardware and a suede interior.",
    sizes: ["One Size"],
    colors: [
      { name: "Black", hex: "#1a1a1a" },
      { name: "Tan", hex: "#c4964f" },
      { name: "Ecru", hex: "#f0e9d6" },
    ],
    images: [
      "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=800&q=80",
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800&q=80",
    ],
    material: "Full-Grain Calfskin",
    inStock: true,
    featured: true,
    rating: 4.8,
    reviews: 156,
  },
  {
    id: "10",
    name: "Heritage Leather Loafers",
    brand: "ATELIER V",
    category: "Accessories",
    subcategory: "Shoes",
    price: 680,
    description:
      "Hand-stitched moccasin loafers in rich Sienna leather. A heritage design modernised with a sleek last and padded footbed.",
    sizes: ["38", "39", "40", "41", "42", "43", "44", "45"],
    colors: [
      { name: "Sienna", hex: "#a0522d" },
      { name: "Black", hex: "#1a1a1a" },
    ],
    images: [
      "https://images.unsplash.com/photo-1549298916-b41d501d3772?w=800&q=80",
      "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800&q=80",
    ],
    material: "Full-Grain Calf Leather",
    inStock: true,
    rating: 4.7,
    reviews: 203,
  },
  {
    id: "11",
    name: "Pleated Silk Evening Shirt",
    brand: "LUXE EDITORIAL",
    category: "Ready-to-Wear",
    subcategory: "Shirts",
    price: 640,
    badge: "LIMITED EDITION",
    description:
      "A statement shirt in fluid pleated silk. Designed for the evening, worn beyond it. With a relaxed collar and cuffed sleeve, this is dressed-down luxury at its finest.",
    sizes: ["XS", "S", "M", "L", "XL"],
    colors: [
      { name: "Ivory", hex: "#f5f0e8" },
      { name: "Pale Rose", hex: "#f5c5c5" },
      { name: "Midnight", hex: "#1a1a3e" },
    ],
    images: [
      "https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?w=800&q=80",
      "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=800&q=80",
    ],
    material: "100% Silk Habotai",
    inStock: true,
    rating: 4.6,
    reviews: 42,
  },
  {
    id: "12",
    name: "Ribbed Cashmere Scarf",
    brand: "MINIMALIST CO.",
    category: "Accessories",
    subcategory: "Scarves",
    price: 220,
    badge: "SEASONAL",
    description:
      "A sumptuous ribbed scarf in pure cashmere. Generously proportioned for versatile styling — wrap, drape, or knot.",
    sizes: ["One Size"],
    colors: [
      { name: "Camel", hex: "#c19a6b" },
      { name: "Ivory", hex: "#f5f5f0" },
      { name: "Slate Blue", hex: "#6a7fa8" },
    ],
    images: [
      "https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?w=800&q=80",
    ],
    material: "100% Pure Cashmere",
    inStock: true,
    rating: 4.9,
    reviews: 89,
  },
];

export const categories = [
  {
    id: "men",
    name: "Men",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600&q=80",
  },
  {
    id: "women",
    name: "Women",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=600&q=80",
  },
  {
    id: "accessories",
    name: "Accessories",
    image: "https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80",
  },
  {
    id: "home",
    name: "Home",
    image: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600&q=80",
  },
];

export const mockOrders = [
  {
    id: "LX-89241",
    date: "Oct 24, 2024",
    items: 2,
    total: 2140.0,
    status: "Shipped" as const,
  },
  {
    id: "LX-88102",
    date: "Sep 15, 2024",
    items: 1,
    total: 890.0,
    status: "Delivered" as const,
  },
  {
    id: "LX-87055",
    date: "Aug 02, 2024",
    items: 3,
    total: 3420.0,
    status: "Delivered" as const,
  },
];

export const getProductById = (id: string) =>
  products.find((p) => p.id === id);

export const getRelatedProducts = (product: Product, count = 4) =>
  products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .slice(0, count);

export const searchProducts = (query: string) => {
  const q = query.toLowerCase();
  return products.filter(
    (p) =>
      p.name.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.subcategory.toLowerCase().includes(q) ||
      p.material.toLowerCase().includes(q)
  );
};
