export type Product = {
  id: string;
  name: string;
  description: string;
  price: number;
  category: string;
  inventory: number;
  images: string[];
  status: 'active' | 'draft' | 'archived';
  createdAt: Date;
  updatedAt: Date;
};

export type Order = {
  id: string;
  customer: Customer;
  products: OrderItem[];
  status: 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';
  total: number;
  createdAt: Date;
  updatedAt: Date;
  shippingAddress: Address;
  billingAddress: Address;
  paymentMethod: string;
  shippingMethod: string;
  notes?: string;
};

export type OrderItem = {
  product: Product;
  quantity: number;
  price: number;
};

export type Customer = {
  id: string;
  name: string;
  email: string;
  phone?: string;
  avatar?: string;
  orders: Order[];
  totalSpent: number;
  createdAt: Date;
  addresses: Address[];
};

export type Address = {
  line1: string;
  line2?: string;
  city: string;
  state: string;
  postalCode: string;
  country: string;
};

export type DashboardStats = {
  revenue: {
    daily: number;
    weekly: number;
    monthly: number;
    yearly: number;
  };
  orders: {
    pending: number;
    processing: number;
    shipped: number;
    delivered: number;
    cancelled: number;
    total: number;
  };
  customers: {
    new: number;
    returning: number;
    total: number;
  };
  products: {
    active: number;
    lowStock: number;
    outOfStock: number;
    total: number;
  };
};

export type ChartData = {
  name: string;
  value: number;
};

export type TimeSeriesData = {
  date: string;
  revenue: number;
  orders: number;
};

export type Campaign = {
  id: string;
  name: string;
  type: 'email' | 'discount' | 'promotion';
  status: 'draft' | 'scheduled' | 'active' | 'completed';
  startDate: Date;
  endDate?: Date;
  budget?: number;
  performance?: {
    impressions: number;
    clicks: number;
    conversions: number;
    revenue: number;
  };
};