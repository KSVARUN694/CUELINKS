import axios from 'axios';

// Demo API configuration - replace with your actual API
const API_KEY = import.meta.env.VITE_API_KEY || 'demo-api-key';
const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.ruraltechstore.com/v1';

// Create axios instance with default config
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Authorization': `Bearer ${API_KEY}`,
    'Content-Type': 'application/json',
    'X-API-Key': API_KEY,
  },
  timeout: 10000, // 10 second timeout
});

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  image_url: string;
  brand: string;
  category: string;
  affiliate_url?: string;
  rating?: number;
  reviews_count?: number;
}

export interface AffiliateLink {
  id: string;
  product_id: string;
  affiliate_url: string;
  tracking_id: string;
  created_at: string;
}

export interface EarningsData {
  total_earnings: number;
  monthly_earnings: number;
  total_clicks: number;
  total_conversions: number;
  conversion_rate: number;
  top_products: Array<{
    product_name: string;
    earnings: number;
    clicks: number;
    conversions: number;
  }>;
}

export interface ClickAnalytics {
  daily_clicks: number[];
  total_clicks: number;
  average_daily_clicks: number;
}

// Demo data for development
const getDemoProducts = (): Product[] => [
  {
    id: '1',
    name: 'Solar Water Pump System',
    description: 'Efficient solar-powered water pump for rural irrigation',
    price: 299.99,
    image_url: 'https://images.unsplash.com/photo-1509391366360-2e959784a276?w=400',
    brand: 'SolarTech',
    category: 'irrigation',
    rating: 4.5,
    reviews_count: 128,
  },
  {
    id: '2',
    name: 'Smart Irrigation Controller',
    description: 'WiFi-enabled irrigation system with weather monitoring',
    price: 199.99,
    image_url: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=400',
    brand: 'AgroSmart',
    category: 'irrigation',
    rating: 4.3,
    reviews_count: 89,
  },
  {
    id: '3',
    name: 'Rural WiFi Router',
    description: 'Long-range WiFi router designed for rural connectivity',
    price: 149.99,
    image_url: 'https://images.unsplash.com/photo-1606904825846-647eb07f5be2?w=400',
    brand: 'ConnectRural',
    category: 'connectivity',
    rating: 4.7,
    reviews_count: 203,
  },
];

// API calls with fallback demo data for development
export const searchProducts = async (query: string, brand?: string, category?: string): Promise<Product[]> => {
  try {
    const response = await api.get('/products/search', {
      params: {
        q: query,
        brand: brand !== 'all' ? brand : undefined,
        category: category !== 'all' ? category : undefined,
      },
    });
    return response.data.products || [];
  } catch (error) {
    console.error('Error searching products:', error);
    // Return demo data for development when API is not available
    return getDemoProducts().filter(product => 
      product.name.toLowerCase().includes(query.toLowerCase()) ||
      product.description.toLowerCase().includes(query.toLowerCase())
    );
  }
};

export const getProductsByBrand = async (brand: string): Promise<Product[]> => {
  try {
    const response = await api.get(`/products/brand/${brand}`);
    return response.data.products || [];
  } catch (error) {
    console.error('Error fetching products by brand:', error);
    return getDemoProducts().filter(product => product.brand === brand);
  }
};

export const generateAffiliateLink = async (productId: string, userId: string): Promise<AffiliateLink> => {
  try {
    const response = await api.post('/affiliate/generate', {
      product_id: productId,
      user_id: userId,
    });
    return response.data;
  } catch (error) {
    console.error('Error generating affiliate link:', error);
    // Return demo affiliate link for development
    return {
      id: `demo-${Date.now()}`,
      product_id: productId,
      affiliate_url: `https://ruraltechstore.com/affiliate/${userId}/${productId}?ref=demo`,
      tracking_id: `track-${Date.now()}`,
      created_at: new Date().toISOString(),
    };
  }
};

// Analytics and earnings with demo data fallback
export const getEarningsData = async (userId: string): Promise<EarningsData> => {
  try {
    const response = await api.get(`/analytics/earnings/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching earnings data:', error);
    // Return demo data for development
    return {
      total_earnings: 12450,
      monthly_earnings: 3200,
      total_clicks: 1250,
      total_conversions: 89,
      conversion_rate: 7.1,
      top_products: [
        { product_name: 'Solar Water Pump', earnings: 2400, clicks: 320, conversions: 24 },
        { product_name: 'Smart Irrigation System', earnings: 1800, clicks: 280, conversions: 18 },
        { product_name: 'Rural WiFi Router', earnings: 1200, clicks: 200, conversions: 12 },
      ],
    };
  }
};

export const getClickAnalytics = async (userId: string): Promise<ClickAnalytics> => {
  try {
    const response = await api.get(`/analytics/clicks/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching click analytics:', error);
    return {
      daily_clicks: [45, 52, 38, 61, 49, 55, 42],
      total_clicks: 1250,
      average_daily_clicks: 42,
    };
  }
};

export const getAllProducts = async (): Promise<Product[]> => {
  try {
    const response = await api.get('/products');
    return response.data.products || [];
  } catch (error) {
    console.error('Error fetching all products:', error);
    return getDemoProducts();
  }
};

export const getProductById = async (id: string): Promise<Product | null> => {
  try {
    const response = await api.get(`/products/${id}`);
    return response.data.product || null;
  } catch (error) {
    console.error('Error fetching product by ID:', error);
    return null;
  }
};