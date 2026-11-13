import type { Product, ProductColor } from "./product";

export interface CartItem {
  id: string; // Composite unique key: `${productId}-${selectedColor || 'default'}`
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  categoryName: string;
  selectedColor?: ProductColor;
  quantity: number;
}

export interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity?: number, selectedColor?: ProductColor) => void;
  removeItem: (itemId: string) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getSubtotal: () => number;
}

