export interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  originalPrice?: number;
  unit: string;
  image: string;
  rating: number;
  reviewsCount: number;
  isOrganic?: boolean;
  isLocal?: boolean;
  isDeal?: boolean;
  badge?: string;
  discountPercent?: number;
  calories?: number;
  origin?: string;
  description: string;
  tags: string[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Category {
  id: string;
  name: string;
  iconName: string;
  itemCount: number;
  image: string;
}

export interface UserAddress {
  id: string;
  label: string;
  street: string;
  city: string;
  zip: string;
  isDefault: boolean;
}

export interface Order {
  id: string;
  items: CartItem[];
  subtotal: number;
  deliveryFee: number;
  tax: number;
  discount: number;
  tip: number;
  total: number;
  status: 'confirmed' | 'picking' | 'on_the_way' | 'delivered';
  createdAt: string;
  estimatedTime: string;
  address: string;
  driverName?: string;
  driverPhone?: string;
}

export type NavTab = 'home' | 'explore' | 'deals' | 'orders' | 'profile' | 'admin';
