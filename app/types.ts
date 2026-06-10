export type ViewType = 'home' | 'collections' | 'configure' | 'bag' | 'admin';

export interface CartItem {
  id: string;
  name: string;
  price: number;
  image: string;
  options?: {
    finish?: string;
    storage?: string;
    care?: string;
    mount?: string;
  };
  quantity: number;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
  category: string;
  description?: string;
  specs?: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'Admin' | 'Editor' | 'Customer';
  status: 'Active' | 'Suspended';
  dateAdded: string;
}

