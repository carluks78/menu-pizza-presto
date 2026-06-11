export interface ProductOption {
  name: string;
  price: string;
}

export interface Product {
  name: string;
  description?: string;
  price?: string;
  prices?: Record<string, string>;
  image: string;
  badge?: string;
  options?: ProductOption[];
}

export interface CartItem {
  id: string;
  product: Product;
  quantity: number;
  selectedSize?: string;
  selectedOptions: string[];
  unitPrice: number;
}
