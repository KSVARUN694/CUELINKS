import React, { useState } from 'react';
import { Search, Link, Copy, CheckCircle, ExternalLink, Loader, AlertCircle } from 'lucide-react';
import { searchProducts, generateAffiliateLink, getAllProducts, Product } from '../services/affiliateApi';
import { useAuth } from '../contexts/AuthContext';

const LinkGenerator = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [generatedLink, setGeneratedLink] = useState('');
  const [copied, setCopied] = useState(false);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(false);
  const [generating, setGenerating] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const { user } = useAuth();

  const brands = [
    { id: 'all', name: 'All Brands' },
    { id: 'rural-tech', name: 'Rural Tech' },
    { id: 'agritech', name: 'AgriTech Solutions' },
    { id: 'connect-rural', name: 'ConnectRural' },
    { id: 'pure-water', name: 'PureWater Tech' },
  ];

  const handleSearch = async () => {
    if (!searchQuery.trim()) {
      setError('Please enter a search term');
      return;
    }
    
    setLoading(true);
    setError(null);
    try {
      const results = await searchProducts(
        searchQuery, 
        selectedBrand === 'all' ? undefined : selectedBrand
      );
      setProducts(results);
      if (results.length === 0) {
        setError('No products found. Please try a different search term or check your API connection.');
      }
    } catch (error) {
      console.error('Search failed:', error);
      setError('Search failed. Please check your API connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateLink = async (product: Product) => {
    if (!user) {
      setError('Please log in to generate affiliate links');
      return;
    }
    
    setGenerating(product.id);
    setError(null);
    try {
      const affiliateLink = await generateAffiliateLink(product.id, user.id);
      setGeneratedLink(affiliateLink.affiliate_url);
    } catch (error) {
      console.error('Link generation failed:', error);
      setError('Failed to generate affiliate link. Please check your API connection.');
    } finally {
      setGenerating(null);
    }
  };

  // Load initial products
  React.useEffect(() => {
    const loadInitialProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const allProducts = await getAllProducts();
        setProducts(allProducts);
        if (allProducts.length === 0) {
          setError('No products available. Please check your API connection.');
        }
      } catch (error) {
        console.error('Failed to load products:', error);
        setError('Failed to load products. Please check your API connection.');
      } finally {
        setLoading(false);
      }
    };
    
    loadInitialProducts();
  }, []);

  const copyLink = () => {
    navigator.clipboard.writeText(generatedLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Link Generator</h1>
          <p className="text-lg text-gray-600">Search for products and generate affiliate links instantly</p>
        </div>

        {/* Search and Filter */}
        <div className="bg-white rounded-2xl p-6 mb-8 shadow-sm">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search for rural tech products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <select
              value={selectedBrand}
              onChange={(e) => setSelectedBrand(e.target.value)}
              className="px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            >
              {brands.map((brand) => (
                <option key={brand.id} value={brand.id}>
                  {brand.name}
                </option>
              ))}
            </select>
            <button 
              onClick={handleSearch}
              disabled={loading}
              className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-green-700 transition-all duration-200 disabled:opacity-50 flex items-center space-x-2"
            >
              {loading && <Loader className="h-4 w-4 animate-spin" />}
              <span>{loading ? 'Searching...' : 'Search'}</span>
            </button>
          </div>
        </div>

        {/* Error Message */}
        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8 flex items-center space-x-2">
            <AlertCircle className="h-5 w-5 text-red-500" />
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {/* Products Grid */}
        {loading ? (
          <div className="text-center py-12">
            <Loader className="h-8 w-8 animate-spin mx-auto mb-4 text-blue-600" />
            <p className="text-gray-600">Loading products...</p>
          </div>
        ) : products.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {products.map((product) => (
              <div key={product.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition-all duration-300">
                <img
                  src={product.image_url}
                  alt={product.name}
                  className="w-full h-48 object-cover"
                  onError={(e) => {
                    const target = e.target as HTMLImageElement;
                    target.src = 'https://images.pexels.com/photos/163064/play-stone-network-networked-interactive-163064.jpeg?auto=compress&cs=tinysrgb&w=400';
                  }}
                />
                <div className="p-4">
                  <h3 className="font-semibold text-gray-900 mb-2 line-clamp-2">{product.name}</h3>
                  <p className="text-sm text-gray-600 mb-3 line-clamp-2">{product.description}</p>
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-lg font-bold text-gray-900">₹{product.price?.toLocaleString() || 'N/A'}</span>
                    <span className="text-sm bg-green-100 text-green-700 px-2 py-1 rounded-full">
                      {product.commission_rate || 0}% commission
                    </span>
                  </div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-sm text-gray-600">{product.brand}</span>
                    <ExternalLink className="h-4 w-4 text-gray-400" />
                  </div>
                  <button
                    onClick={() => handleGenerateLink(product)}
                    disabled={generating === product.id}
                    className="w-full bg-gradient-to-r from-blue-600 to-green-600 text-white py-2 rounded-lg font-medium hover:from-blue-700 hover:to-green-700 transition-all duration-200 flex items-center justify-center space-x-2 disabled:opacity-50"
                  >
                    {generating === product.id ? (
                      <>
                        <Loader className="h-4 w-4 animate-spin" />
                        <span>Generating...</span>
                      </>
                    ) : (
                      <>
                        <Link className="h-4 w-4" />
                        <span>Generate Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : !loading && (
          <div className="text-center py-12">
            <p className="text-gray-600 mb-4">No products found</p>
            <p className="text-sm text-gray-500">Try searching for different terms or check your API connection</p>
          </div>
        )}

        {/* Generated Link */}
        {generatedLink && (
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Generated Affiliate Link</h3>
            <div className="flex items-center gap-4">
              <div className="flex-1 bg-gray-50 rounded-lg p-3 font-mono text-sm text-gray-700 break-all">
                {generatedLink}
              </div>
              <button
                onClick={copyLink}
                className="bg-blue-600 text-white p-3 rounded-lg hover:bg-blue-700 transition-colors duration-200 flex items-center space-x-2"
              >
                {copied ? <CheckCircle className="h-5 w-5" /> : <Copy className="h-5 w-5" />}
                <span>{copied ? 'Copied!' : 'Copy'}</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default LinkGenerator;