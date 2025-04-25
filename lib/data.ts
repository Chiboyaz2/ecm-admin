import { 
  Product, 
  Order, 
  Customer, 
  DashboardStats, 
  TimeSeriesData, 
  ChartData,
  Campaign 
} from './types';

// Sample products
export const products: Product[] = [
  {
    id: '1',
    name: 'Modern Desk Lamp',
    description: 'A sleek, adjustable desk lamp with wireless charging capability.',
    price: 89.99,
    category: 'Home Office',
    inventory: 45,
    images: [
      'https://images.pexels.com/photos/1112598/pexels-photo-1112598.jpeg',
    ],
    status: 'active',
    createdAt: new Date('2023-09-15'),
    updatedAt: new Date('2023-12-01'),
  },
  {
    id: '2',
    name: 'Ergonomic Office Chair',
    description: 'Fully adjustable office chair with lumbar support and breathable mesh back.',
    price: 249.99,
    category: 'Furniture',
    inventory: 12,
    images: [
      'https://images.pexels.com/photos/1957478/pexels-photo-1957478.jpeg',
    ],
    status: 'active',
    createdAt: new Date('2023-08-20'),
    updatedAt: new Date('2023-11-15'),
  },
  {
    id: '3',
    name: 'Wireless Bluetooth Earbuds',
    description: 'Premium sound quality earbuds with active noise cancellation and 8-hour battery life.',
    price: 129.99,
    category: 'Electronics',
    inventory: 78,
    images: [
      'https://images.pexels.com/photos/3780681/pexels-photo-3780681.jpeg',
    ],
    status: 'active',
    createdAt: new Date('2023-10-05'),
    updatedAt: new Date('2023-12-10'),
  },
  {
    id: '4',
    name: 'Ceramic Plant Pot Set',
    description: 'Set of 3 minimalist ceramic plant pots in varying sizes with drainage plates.',
    price: 49.99,
    category: 'Home Decor',
    inventory: 32,
    images: [
      'https://images.pexels.com/photos/4207909/pexels-photo-4207909.jpeg',
    ],
    status: 'active',
    createdAt: new Date('2023-11-01'),
    updatedAt: new Date('2023-12-05'),
  },
  {
    id: '5',
    name: 'Smart Fitness Watch',
    description: 'Water-resistant fitness tracker with heart rate monitor, sleep tracking, and 7-day battery life.',
    price: 179.99,
    category: 'Electronics',
    inventory: 5,
    images: [
      'https://images.pexels.com/photos/4464822/pexels-photo-4464822.jpeg',
    ],
    status: 'active',
    createdAt: new Date('2023-09-25'),
    updatedAt: new Date('2023-12-12'),
  },
  {
    id: '6',
    name: 'Portable Espresso Maker',
    description: 'Compact, manual espresso maker for travel and camping.',
    price: 59.99,
    category: 'Kitchen',
    inventory: 0,
    images: [
      'https://images.pexels.com/photos/312418/pexels-photo-312418.jpeg',
    ],
    status: 'active',
    createdAt: new Date('2023-10-10'),
    updatedAt: new Date('2023-11-30'),
  },
  {
    id: '7',
    name: 'Leather Laptop Sleeve',
    description: 'Premium leather laptop sleeve with magnetic closure for 13-15" laptops.',
    price: 79.99,
    category: 'Accessories',
    inventory: 24,
    images: [
      'https://images.pexels.com/photos/18105/pexels-photo.jpg',
    ],
    status: 'draft',
    createdAt: new Date('2023-11-15'),
    updatedAt: new Date('2023-12-08'),
  },
  {
    id: '8',
    name: 'Smart LED Light Bulbs (4-pack)',
    description: 'Color-changing smart bulbs compatible with voice assistants.',
    price: 39.99,
    category: 'Smart Home',
    inventory: 52,
    images: [
      'https://images.pexels.com/photos/577514/pexels-photo-577514.jpeg',
    ],
    status: 'active',
    createdAt: new Date('2023-08-05'),
    updatedAt: new Date('2023-11-20'),
  },
];

// Sample customers
export const customers: Customer[] = [
  {
    id: '1',
    name: 'Emma Johnson',
    email: 'emma.johnson@example.com',
    phone: '(555) 123-4567',
    avatar: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg',
    orders: [],
    totalSpent: 645.95,
    createdAt: new Date('2023-01-15'),
    addresses: [
      {
        line1: '123 Main St',
        line2: 'Apt 4B',
        city: 'Portland',
        state: 'OR',
        postalCode: '97201',
        country: 'USA'
      }
    ]
  },
  {
    id: '2',
    name: 'Michael Chen',
    email: 'michael.chen@example.com',
    phone: '(555) 987-6543',
    avatar: 'https://images.pexels.com/photos/614810/pexels-photo-614810.jpeg',
    orders: [],
    totalSpent: 1290.45,
    createdAt: new Date('2023-03-22'),
    addresses: [
      {
        line1: '456 Oak Ave',
        city: 'Chicago',
        state: 'IL',
        postalCode: '60611',
        country: 'USA'
      }
    ]
  },
  {
    id: '3',
    name: 'Sophie Martinez',
    email: 'sophie.m@example.com',
    phone: '(555) 765-4321',
    avatar: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg',
    orders: [],
    totalSpent: 328.50,
    createdAt: new Date('2023-05-07'),
    addresses: [
      {
        line1: '789 Pine St',
        city: 'Austin',
        state: 'TX',
        postalCode: '78701',
        country: 'USA'
      }
    ]
  },
  {
    id: '4',
    name: 'Alexander Williams',
    email: 'alex.w@example.com',
    phone: '(555) 234-5678',
    avatar: 'https://images.pexels.com/photos/220453/pexels-photo-220453.jpeg',
    orders: [],
    totalSpent: 1475.25,
    createdAt: new Date('2022-11-30'),
    addresses: [
      {
        line1: '101 Lake Dr',
        line2: 'Suite 300',
        city: 'Seattle',
        state: 'WA',
        postalCode: '98101',
        country: 'USA'
      }
    ]
  },
  {
    id: '5',
    name: 'Olivia Brown',
    email: 'olivia.brown@example.com',
    phone: '(555) 876-5432',
    avatar: 'https://images.pexels.com/photos/774909/pexels-photo-774909.jpeg',
    orders: [],
    totalSpent: 892.75,
    createdAt: new Date('2023-02-14'),
    addresses: [
      {
        line1: '222 Maple Rd',
        city: 'Boston',
        state: 'MA',
        postalCode: '02108',
        country: 'USA'
      }
    ]
  }
];

// Sample orders (after customer definition so we can reference customers)
export const orders: Order[] = [
  {
    id: 'ORD-2023-0001',
    customer: customers[0],
    products: [
      { product: products[0], quantity: 1, price: products[0].price },
      { product: products[3], quantity: 2, price: products[3].price }
    ],
    status: 'delivered',
    total: 189.97,
    createdAt: new Date('2023-11-15'),
    updatedAt: new Date('2023-11-18'),
    shippingAddress: customers[0].addresses[0],
    billingAddress: customers[0].addresses[0],
    paymentMethod: 'Credit Card',
    shippingMethod: 'Standard Shipping'
  },
  {
    id: 'ORD-2023-0002',
    customer: customers[1],
    products: [
      { product: products[4], quantity: 1, price: products[4].price }
    ],
    status: 'shipped',
    total: 179.99,
    createdAt: new Date('2023-12-01'),
    updatedAt: new Date('2023-12-02'),
    shippingAddress: customers[1].addresses[0],
    billingAddress: customers[1].addresses[0],
    paymentMethod: 'PayPal',
    shippingMethod: 'Express Shipping'
  },
  {
    id: 'ORD-2023-0003',
    customer: customers[2],
    products: [
      { product: products[2], quantity: 1, price: products[2].price },
      { product: products[7], quantity: 1, price: products[7].price }
    ],
    status: 'processing',
    total: 169.98,
    createdAt: new Date('2023-12-05'),
    updatedAt: new Date('2023-12-06'),
    shippingAddress: customers[2].addresses[0],
    billingAddress: customers[2].addresses[0],
    paymentMethod: 'Credit Card',
    shippingMethod: 'Standard Shipping'
  },
  {
    id: 'ORD-2023-0004',
    customer: customers[3],
    products: [
      { product: products[1], quantity: 1, price: products[1].price }
    ],
    status: 'pending',
    total: 249.99,
    createdAt: new Date(Date.now() - 1000 * 60 * 60), // 1 hour ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 60),
    shippingAddress: customers[3].addresses[0],
    billingAddress: customers[3].addresses[0],
    paymentMethod: 'Credit Card',
    shippingMethod: 'Standard Shipping'
  },
  {
    id: 'ORD-2023-0005',
    customer: customers[4],
    products: [
      { product: products[3], quantity: 3, price: products[3].price },
      { product: products[5], quantity: 1, price: products[5].price }
    ],
    status: 'shipped',
    total: 209.96,
    createdAt: new Date('2023-12-03'),
    updatedAt: new Date('2023-12-04'),
    shippingAddress: customers[4].addresses[0],
    billingAddress: customers[4].addresses[0],
    paymentMethod: 'Apple Pay',
    shippingMethod: 'Standard Shipping'
  },
  {
    id: 'ORD-2023-0006',
    customer: customers[0],
    products: [
      { product: products[4], quantity: 1, price: products[4].price },
      { product: products[2], quantity: 1, price: products[2].price }
    ],
    status: 'pending',
    total: 309.98,
    createdAt: new Date(Date.now() - 1000 * 60 * 30), // 30 minutes ago
    updatedAt: new Date(Date.now() - 1000 * 60 * 30),
    shippingAddress: customers[0].addresses[0],
    billingAddress: customers[0].addresses[0],
    paymentMethod: 'Credit Card',
    shippingMethod: 'Express Shipping'
  },
  {
    id: 'ORD-2023-0007',
    customer: customers[1],
    products: [
      { product: products[6], quantity: 1, price: products[6].price }
    ],
    status: 'processing',
    total: 79.99,
    createdAt: new Date('2023-12-07'),
    updatedAt: new Date('2023-12-07'),
    shippingAddress: customers[1].addresses[0],
    billingAddress: customers[1].addresses[0],
    paymentMethod: 'PayPal',
    shippingMethod: 'Standard Shipping'
  }
];

// Add orders to customers
customers[0].orders = [orders[0], orders[5]];
customers[1].orders = [orders[1], orders[6]];
customers[2].orders = [orders[2]];
customers[3].orders = [orders[3]];
customers[4].orders = [orders[4]];

// Dashboard statistics
export const dashboardStats: DashboardStats = {
  revenue: {
    daily: 689.97,
    weekly: 3892.50,
    monthly: 15280.75,
    yearly: 183245.99
  },
  orders: {
    pending: 2,
    processing: 2,
    shipped: 2,
    delivered: 1,
    cancelled: 0,
    total: 7
  },
  customers: {
    new: 12,
    returning: 38,
    total: 50
  },
  products: {
    active: 7,
    lowStock: 1,
    outOfStock: 1,
    total: 8
  }
};

// Time series data for charts
export const timeSeriesData: TimeSeriesData[] = [
  { date: '2023-11-01', revenue: 541.23, orders: 5 },
  { date: '2023-11-02', revenue: 609.87, orders: 6 },
  { date: '2023-11-03', revenue: 487.65, orders: 4 },
  { date: '2023-11-04', revenue: 721.34, orders: 7 },
  { date: '2023-11-05', revenue: 598.45, orders: 5 },
  { date: '2023-11-06', revenue: 432.12, orders: 4 },
  { date: '2023-11-07', revenue: 510.98, orders: 5 },
  { date: '2023-11-08', revenue: 689.76, orders: 6 },
  { date: '2023-11-09', revenue: 723.45, orders: 7 },
  { date: '2023-11-10', revenue: 567.23, orders: 5 },
  { date: '2023-11-11', revenue: 498.65, orders: 5 },
  { date: '2023-11-12', revenue: 612.34, orders: 6 },
  { date: '2023-11-13', revenue: 587.98, orders: 5 },
  { date: '2023-11-14', revenue: 632.45, orders: 6 },
  { date: '2023-11-15', revenue: 789.32, orders: 8 },
  { date: '2023-11-16', revenue: 654.76, orders: 6 },
  { date: '2023-11-17', revenue: 578.98, orders: 5 },
  { date: '2023-11-18', revenue: 698.43, orders: 7 },
  { date: '2023-11-19', revenue: 543.21, orders: 5 },
  { date: '2023-11-20', revenue: 687.65, orders: 6 },
  { date: '2023-11-21', revenue: 732.43, orders: 7 },
  { date: '2023-11-22', revenue: 598.76, orders: 6 },
  { date: '2023-11-23', revenue: 645.32, orders: 6 },
  { date: '2023-11-24', revenue: 789.54, orders: 8 },
  { date: '2023-11-25', revenue: 812.43, orders: 8 },
  { date: '2023-11-26', revenue: 743.21, orders: 7 },
  { date: '2023-11-27', revenue: 687.98, orders: 7 },
  { date: '2023-11-28', revenue: 654.32, orders: 6 },
  { date: '2023-11-29', revenue: 712.54, orders: 7 },
  { date: '2023-11-30', revenue: 798.76, orders: 8 }
];

// Category distribution data for pie chart
export const productCategoryData: ChartData[] = [
  { name: 'Electronics', value: 35 },
  { name: 'Home Decor', value: 20 },
  { name: 'Furniture', value: 15 },
  { name: 'Kitchen', value: 10 },
  { name: 'Accessories', value: 12 },
  { name: 'Smart Home', value: 8 }
];

// Revenue by channel
export const revenueByChannel: ChartData[] = [
  { name: 'Direct', value: 45 },
  { name: 'Organic Search', value: 25 },
  { name: 'Social Media', value: 15 },
  { name: 'Email', value: 10 },
  { name: 'Affiliates', value: 5 }
];

// Sample marketing campaigns
export const campaigns: Campaign[] = [
  {
    id: '1',
    name: 'Holiday Season Special',
    type: 'discount',
    status: 'active',
    startDate: new Date('2023-12-01'),
    endDate: new Date('2023-12-25'),
    budget: 2000,
    performance: {
      impressions: 15420,
      clicks: 3254,
      conversions: 387,
      revenue: 12480
    }
  },
  {
    id: '2',
    name: 'New Customer Welcome',
    type: 'email',
    status: 'active',
    startDate: new Date('2023-11-01'),
    endDate: undefined, // Ongoing
    performance: {
      impressions: 8750,
      clicks: 1245,
      conversions: 320,
      revenue: 9650
    }
  },
  {
    id: '3',
    name: 'Spring Collection Launch',
    type: 'promotion',
    status: 'scheduled',
    startDate: new Date('2024-03-01'),
    endDate: new Date('2024-03-31'),
    budget: 3500
  },
  {
    id: '4',
    name: 'Abandoned Cart Recovery',
    type: 'email',
    status: 'active',
    startDate: new Date('2023-10-15'),
    endDate: undefined, // Ongoing
    performance: {
      impressions: 4321,
      clicks: 1087,
      conversions: 256,
      revenue: 7890
    }
  },
  {
    id: '5',
    name: 'Black Friday Flash Sale',
    type: 'discount',
    status: 'completed',
    startDate: new Date('2023-11-24'),
    endDate: new Date('2023-11-27'),
    budget: 5000,
    performance: {
      impressions: 32560,
      clicks: 8765,
      conversions: 1432,
      revenue: 45670
    }
  }
];