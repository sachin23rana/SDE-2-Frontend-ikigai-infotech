export interface Product {
  id: string;
  name: string;
  brand: string;
  category: string;
  subcategory: string;
  gender?: string;
  price: number;
  originalPrice?: number;
  description: string;
  badge?: string;
  sizes: string[];
  colors: { name: string; hex: string }[];
  images: string[];
  material: string;
  inStock: boolean;
  featured?: boolean;
  isNew?: boolean;
  rating: number;
  reviews: number;
}

export interface CartItem extends Product {
  selectedSize: string;
  selectedColor: string;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: number;
  total: number;
  status: "Processing" | "Shipped" | "Delivered" | "Cancelled";
}
