export interface Review {
  id: string;
  username: string;
  rating: number;
  text: string;
  date: string;
}

export interface Product {
  id: string;
  name: string;
  description: string;
  benefits: string[];
  ingredients: string[];
  price: number;
  category: 'Powders' | 'Capsules' | 'Tea Leaves' | 'Blends';
  rating: number;
  image: string;
  reviews: Review[];
  stock: number;
  weight?: string;
  capsuleCount?: number;
}

export interface BlogPost {
  id: string;
  title: string;
  content: string;
  excerpt: string;
  image: string;
  videoUrl?: string;
  category: string;
  readTime: string;
  date: string;
  views: number;
  likes: number;
  commentsCount: number;
  ingredients: string[];
  metaTitle?: string;
  metaKeywords?: string;
  ogKeyword?: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface Order {
  id: string;
  date: string;
  items: CartItem[];
  total: number;
  discount: number;
  status: 'Processing' | 'Preparing' | 'Shipped' | 'Out for Delivery' | 'Delivered';
  shippingAddress: {
    fullName: string;
    email: string;
    street: string;
    city: string;
    state: string;
    zipCode: string;
  };
  trackingLogs: {
    time: string;
    status: string;
    description: string;
    completed: boolean;
  }[];
}

export interface PushNotification {
  id: string;
  title: string;
  message: string;
  type: 'promo' | 'order' | 'blog' | 'system';
  date: string;
  read: boolean;
}

export interface ContactInquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  message: string;
  productId?: string;
  date: string;
}

export interface UserProfile {
  fullName: string;
  email: string;
  phone: string;
  avatar: string;
  savedPreferences: {
    newsletter: boolean;
    smsAlerts: boolean;
    primaryIngredientInterest: string;
  };
}
