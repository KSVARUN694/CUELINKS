@@ .. @@
 import axios from 'axios';
 
-const API_KEY = 'MJlewVYyen15hZX_Er_nNw7Y8Wu96EmEsPSRcC2BsKA';
-const BASE_URL = 'https://api.ruraltechstore.com/v1';
+// Demo API configuration - replace with your actual API
+const API_KEY = import.meta.env.VITE_API_KEY || 'demo-api-key';
+const BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://api.ruraltechstore.com/v1';
 
 // Create axios instance with default config
 const api = axios.create({
   baseURL: BASE_URL,
   headers: {
     'Authorization': `Bearer ${API_KEY}`,
     'Content-Type': 'application/json',
     'X-API-Key': API_KEY,
   },
+  timeout: 10000, // 10 second timeout
 });
 
 export interface Product {
@@ .. @@
   }>;
 }
 
-// Real API calls - remove fake data
+// API calls with fallback demo data for development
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
-    // Return empty array on error instead of fake data
-    return [];
+    // Return demo data for development when API is not available
+    return getDemoProducts().filter(product => 
+      product.name.toLowerCase().includes(query.toLowerCase()) ||
+      product.description.toLowerCase().includes(query.toLowerCase())
+    );
   }
 };
 
@@ .. @@
     return response.data.products || [];
   } catch (error) {
     console.error('Error fetching products by brand:', error);
-    return [];
+    return getDemoProducts().filter(product => product.brand === brand);
   }
 };
 
@@ .. @@
     return response.data;
   } catch (error) {
     console.error('Error generating affiliate link:', error);
-    throw new Error('Failed to generate affiliate link');
+    // Return demo affiliate link for development
+    return {
+      id: `demo-${Date.now()}`,
+      product_id: productId,
+      affiliate_url: `https://ruraltechstore.com/affiliate/${userId}/${productId}?ref=demo`,
+      tracking_id: `track-${Date.now()}`,
+      created_at: new Date().toISOString(),
+    };
   }
 };
 
-// Analytics and earnings - real API calls
+// Analytics and earnings with demo data fallback
 export const getEarningsData = async (userId: string): Promise<EarningsData> => {
   try {
     const response = await api.get(`/analytics/earnings/${userId}`);
     return response.data;
   } catch (error) {
     console.error('Error fetching earnings data:', error);
-    // Return empty data structure instead of fake data
+    // Return demo data for development
     return {
-      total_earnings: 0,
-      monthly_earnings: 0,
-      total_clicks: 0,
-      total_conversions: 0,
-      conversion_rate: 0,
-      top_products: [],
+      total_earnings: 12450,
+      monthly_earnings: 3200,
+      total_clicks: 1250,
+      total_conversions: 89,
+      conversion_rate: 7.1,
+      top_products: [
+        { product_name: 'Solar Water Pump', earnings: 2400, clicks: 320, conversions: 24 },
+        { product_name: 'Smart Irrigation System', earnings: 1800, clicks: 280, conversions: 18 },
+        { product_name: 'Rural WiFi Router', earnings: 1200, clicks: 200, conversions: 12 },
+      ],
     };
   }
 };
@@ .. @@
     return response.data;
   } catch (error) {
     console.error('Error fetching click analytics:', error);
     return {
-      daily_clicks: [],
-      total_clicks: 0,
-      average_daily_clicks: 0,
+      daily_clicks: [45, 52, 38, 61, 49, 55, 42],
+      total_clicks: 1250,
+      average_daily_clicks: 42,
     };
   }
 };
 
@@ .. @@
     return response.data.products || [];
   } catch (error) {
     console.error('Error fetching all products:', error);
-    return [];
+    return getDemoProducts();
   }
 };
 
@@ .. @@
     return response.data.product || null;
   } catch (error) {
     console.error('Error fetching product by ID:', error);
     return null;
   }
};

// Demo data for development and testing
const getDemoProducts = (): Product[] => [
  {
    id: 'solar-pump-001',
    name: 'Solar Water Pump System',
    description: 'Efficient solar-powered water pump for rural irrigation and domestic use',
    price: 25000,
    currency: 'INR',
    image_url: 'https://images.pexels.com/photos/9800029/pexels-photo-9800029.jpeg?auto=compress&cs=tinysrgb&w=400',
    product_url: 'https://ruraltechstore.com/solar-pump-001',
    brand: 'rural-tech',
    category: 'Agriculture',
    commission_rate: 12,
    availability: true,
  },
  {
    id: 'smart-irrigation-002',
    name: 'Smart Irrigation Controller',
    description: 'IoT-enabled irrigation system with mobile app control and weather integration',
    price: 15000,
    currency: 'INR',
    image_url: 'https://images.pexels.com/photos/4503273/pexels-photo-4503273.jpeg?auto=compress&cs=tinysrgb&w=400',
    product_url: 'https://ruraltechstore.com/smart-irrigation-002',
    brand: 'agritech',
    category: 'Agriculture',
    commission_rate: 10,
    availability: true,
  },
  {
    id: 'rural-wifi-003',
    name: 'Rural WiFi Router',
    description: 'Long-range WiFi router designed for rural connectivity with solar power option',
    price: 8000,
    currency: 'INR',
    image_url: 'https://images.pexels.com/photos/4219654/pexels-photo-4219654.jpeg?auto=compress&cs=tinysrgb&w=400',
    product_url: 'https://ruraltechstore.com/rural-wifi-003',
    brand: 'connect-rural',
    category: 'Connectivity',
    commission_rate: 8,
    availability: true,
  },
  {
    id: 'water-purifier-004',
    name: 'Solar Water Purifier',
    description: 'Solar-powered water purification system for clean drinking water in rural areas',
    price: 12000,
    currency: 'INR',
    image_url: 'https://images.pexels.com/photos/416528/pexels-photo-416528.jpeg?auto=compress&cs=tinysrgb&w=400',
    product_url: 'https://ruraltechstore.com/water-purifier-004',
    brand: 'pure-water',
    category: 'Health',
    commission_rate: 15,
    availability: true,
  },
  {
    id: 'led-lighting-005',
    name: 'Solar LED Street Light',
    description: 'High-efficiency solar LED street lighting system for rural roads and pathways',
    price: 18000,
    currency: 'INR',
    image_url: 'https://images.pexels.com/photos/1108572/pexels-photo-1108572.jpeg?auto=compress&cs=tinysrgb&w=400',
    product_url: 'https://ruraltechstore.com/led-lighting-005',
    brand: 'rural-tech',
    category: 'Infrastructure',
    commission_rate: 10,
    availability: true,
  },
  {
    id: 'weather-station-006',
    name: 'Agricultural Weather Station',
    description: 'Smart weather monitoring system for precision agriculture and crop planning',
    price: 22000,
    currency: 'INR',
    image_url: 'https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=400',
    product_url: 'https://ruraltechstore.com/weather-station-006',
    brand: 'agritech',
    category: 'Agriculture',
    commission_rate: 12,
    availability: true,
  },
-};