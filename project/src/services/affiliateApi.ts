import axios from 'axios';

const API_KEY = 'MJlewVYyen15hZX_Er_nNw7Y8Wu96EmEsPSRcC2BsKA';
const BASE_URL = 'https://api.ruraltechstore.com/v1';

// Create axios instance with default config
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Authorization': `Bearer ${API_KEY}`,
    'Content-Type': 'application/json',
    'X-API-Key': API_KEY,
  },
});

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: string;
  image_url: string;
  product_url: string;
  brand: string;
  category: string;
  commission_rate: number;
  availability: boolean;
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

// Real API calls - remove fake data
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
    // Return empty array on error instead of fake data
    return [];
  }
};

export const getProductsByBrand = async (brand: string): Promise<Product[]> => {
  try {
    const response = await api.get(`/products/brand/${brand}`);
    return response.data.products || [];
  } catch (error) {
    console.error('Error fetching products by brand:', error);
    return [];
  }
};

// Affiliate link generation
export const generateAffiliateLink = async (productId: string, userId: string): Promise<AffiliateLink> => {
  try {
    const response = await api.post('/affiliate/generate-link', {
      product_id: productId,
      user_id: userId,
    });
    return response.data;
  } catch (error) {
    console.error('Error generating affiliate link:', error);
    throw new Error('Failed to generate affiliate link');
  }
};

// Analytics and earnings - real API calls
export const getEarningsData = async (userId: string): Promise<EarningsData> => {
  try {
    const response = await api.get(`/analytics/earnings/${userId}`);
    return response.data;
  } catch (error) {
    console.error('Error fetching earnings data:', error);
    // Return empty data structure instead of fake data
    return {
      total_earnings: 0,
      monthly_earnings: 0,
      total_clicks: 0,
      total_conversions: 0,
      conversion_rate: 0,
      top_products: [],
    };
  }
};

export const getClickAnalytics = async (userId: string, period: string = '30d'): Promise<any> => {
  try {
    const response = await api.get(`/analytics/clicks/${userId}`, {
      params: { period },
    });
    return response.data;
  } catch (error) {
    console.error('Error fetching click analytics:', error);
    return {
      daily_clicks: [],
      total_clicks: 0,
      average_daily_clicks: 0,
    };
  }
};

// Get all available products
export const getAllProducts = async (): Promise<Product[]> => {
  try {
    const response = await api.get('/products');
    return response.data.products || [];
  } catch (error) {
    console.error('Error fetching all products:', error);
    return [];
  }
};

// Get product by ID
export const getProductById = async (productId: string): Promise<Product | null> => {
  try {
    const response = await api.get(`/products/${productId}`);
    return response.data.product || null;
  } catch (error) {
    console.error('Error fetching product by ID:', error);
    return null;
  }
};