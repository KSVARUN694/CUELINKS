import React from 'react';
import { TrendingUp, DollarSign, MousePointer, Target, Award } from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';
import { getEarningsData, EarningsData } from '../services/affiliateApi';

const Dashboard = () => {
  const { user } = useAuth();
  const [earningsData, setEarningsData] = React.useState<EarningsData | null>(null);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState<string | null>(null);

  React.useEffect(() => {
    const fetchEarningsData = async () => {
      if (!user) {
        setLoading(false);
        return;
      }
      
      try {
        setError(null);
        const data = await getEarningsData(user.id);
        setEarningsData(data);
      } catch (error) {
        console.error('Failed to fetch earnings data:', error);
        setError('Failed to load earnings data. Please check your API connection.');
      } finally {
        setLoading(false);
      }
    };

    fetchEarningsData();
  }, [user]);

  if (loading) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-600">Loading dashboard...</p>
          </div>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-md mx-auto">
              <p className="text-red-700">{error}</p>
              <p className="text-red-600 text-sm mt-2">Please ensure your API is properly configured.</p>
            </div>
          </div>
        </div>
      </section>
    );
  }

  const stats = [
    { 
      label: 'Total Earnings', 
      value: `₹${earningsData?.total_earnings?.toLocaleString() || '0'}`, 
      change: 'Connect API for live data', 
      icon: DollarSign, 
      color: 'text-green-500' 
    },
    { 
      label: 'This Month', 
      value: `₹${earningsData?.monthly_earnings?.toLocaleString() || '0'}`, 
      change: 'Real-time tracking', 
      icon: TrendingUp, 
      color: 'text-blue-500' 
    },
    { 
      label: 'Total Clicks', 
      value: earningsData?.total_clicks?.toLocaleString() || '0', 
      change: 'Link performance', 
      icon: MousePointer, 
      color: 'text-purple-500' 
    },
    { 
      label: 'Conversions', 
      value: earningsData?.total_conversions?.toLocaleString() || '0', 
      change: `${earningsData?.conversion_rate?.toFixed(1) || '0.0'}% rate`, 
      icon: Target, 
      color: 'text-orange-500' 
    },
  ];

  const topProducts = earningsData?.top_products || [];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">Your Affiliate Dashboard</h2>
          <p className="text-xl text-gray-600">
            Welcome back, {user?.user_metadata?.full_name || user?.email}! 
            {earningsData?.total_earnings === 0 && ' Start generating affiliate links to see your performance data.'}
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div key={index} className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-lg transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className={`p-2 rounded-lg bg-gray-50`}>
                    <Icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <span className="text-sm font-medium text-gray-500">{stat.change}</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{stat.value}</h3>
                <p className="text-gray-600">{stat.label}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Top Performing Products */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Top Performing Products</h3>
            <div className="space-y-4">
              {topProducts.length > 0 ? (
                topProducts.map((product, index) => (
                  <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                    <div className="flex-1">
                      <h4 className="font-medium text-gray-900">{product.product_name}</h4>
                      <p className="text-sm text-gray-600">{product.clicks || 0} clicks • {product.conversions || 0} conversions</p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-green-600">₹{product.earnings || 0}</p>
                      <p className="text-sm text-gray-600">{product.clicks > 0 ? ((product.conversions / product.clicks) * 100).toFixed(1) : '0.0'}% CVR</p>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <p>No products data available yet.</p>
                  <p className="text-sm">Start generating affiliate links to see your top performers!</p>
                </div>
              )}
            </div>
          </div>

          {/* Getting Started Guide */}
          <div className="bg-white border border-gray-200 rounded-2xl p-6">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Getting Started</h3>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-blue-600 text-sm font-semibold">1</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Generate Your First Link</h4>
                  <p className="text-sm text-gray-600">Use the Link Generator to create affiliate links for rural tech products</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-green-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-green-600 text-sm font-semibold">2</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Share & Promote</h4>
                  <p className="text-sm text-gray-600">Share your affiliate links on social media, blogs, or websites</p>
                </div>
              </div>
              
              <div className="flex items-start space-x-3">
                <div className="w-6 h-6 bg-purple-100 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="text-purple-600 text-sm font-semibold">3</span>
                </div>
                <div>
                  <h4 className="font-medium text-gray-900">Track & Earn</h4>
                  <p className="text-sm text-gray-600">Monitor your performance and earn up to 15% commission</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-12 flex flex-col sm:flex-row gap-4 justify-center">
          <button className="bg-gradient-to-r from-blue-600 to-green-600 text-white px-8 py-4 rounded-xl font-semibold hover:from-blue-700 hover:to-green-700 transition-all duration-200 flex items-center justify-center space-x-2">
            <Target className="h-5 w-5" />
            <span>Generate New Link</span>
          </button>
          <button className="border-2 border-blue-600 text-blue-600 px-8 py-4 rounded-xl font-semibold hover:bg-blue-50 transition-all duration-200 flex items-center justify-center space-x-2">
            <Award className="h-5 w-5" />
            <span>View Analytics</span>
          </button>
        </div>
      </div>
    </section>
  );
};

export default Dashboard;