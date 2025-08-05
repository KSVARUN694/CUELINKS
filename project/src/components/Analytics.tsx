import React from 'react';
import { TrendingUp, MousePointer, Target, DollarSign, Calendar, Users, Eye, Award } from 'lucide-react';

const Analytics = () => {
  const metrics = [
    { label: 'Total Revenue', value: '₹45,230', change: '+23.5%', icon: DollarSign, color: 'text-green-500' },
    { label: 'Total Clicks', value: '8,457', change: '+18.2%', icon: MousePointer, color: 'text-blue-500' },
    { label: 'Conversions', value: '542', change: '+15.8%', icon: Target, color: 'text-purple-500' },
    { label: 'Conversion Rate', value: '6.4%', change: '+2.1%', icon: TrendingUp, color: 'text-orange-500' },
  ];

  const topProducts = [
    { name: 'iPhone 15 Pro', clicks: 1250, conversions: 89, revenue: '₹8,450', brand: 'Amazon' },
    { name: 'Samsung Galaxy S24', clicks: 980, conversions: 67, revenue: '₹6,720', brand: 'Flipkart' },
    { name: 'Nike Air Jordan', clicks: 850, conversions: 52, revenue: '₹4,890', brand: 'Myntra' },
    { name: 'MacBook Pro M3', clicks: 720, conversions: 34, revenue: '₹9,250', brand: 'Amazon' },
  ];

  const monthlyData = [
    { month: 'Jan', revenue: 12400, clicks: 2800 },
    { month: 'Feb', revenue: 15200, clicks: 3200 },
    { month: 'Mar', revenue: 18600, clicks: 3800 },
    { month: 'Apr', revenue: 21300, clicks: 4100 },
    { month: 'May', revenue: 24800, clicks: 4500 },
    { month: 'Jun', revenue: 28500, clicks: 4900 },
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">Analytics Dashboard</h1>
          <p className="text-lg text-gray-600">Comprehensive insights into your affiliate performance</p>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {metrics.map((metric, index) => {
            const Icon = metric.icon;
            return (
              <div key={index} className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-all duration-300">
                <div className="flex items-center justify-between mb-4">
                  <div className="p-2 rounded-lg bg-gray-50">
                    <Icon className={`h-6 w-6 ${metric.color}`} />
                  </div>
                  <span className="text-sm font-medium text-green-600">{metric.change}</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-1">{metric.value}</h3>
                <p className="text-gray-600">{metric.label}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          {/* Revenue Trend */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Revenue Trend</h3>
            <div className="space-y-4">
              {monthlyData.map((data, index) => {
                const maxRevenue = Math.max(...monthlyData.map(d => d.revenue));
                const width = (data.revenue / maxRevenue) * 100;
                return (
                  <div key={data.month} className="flex items-center space-x-4">
                    <span className="w-8 text-sm text-gray-600">{data.month}</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-green-500 to-blue-500 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${width}%` }}
                      ></div>
                    </div>
                    <span className="w-20 text-sm font-medium text-gray-900">₹{data.revenue.toLocaleString()}</span>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Click Trend */}
          <div className="bg-white rounded-2xl p-6 shadow-sm">
            <h3 className="text-xl font-semibold text-gray-900 mb-6">Click Trend</h3>
            <div className="space-y-4">
              {monthlyData.map((data, index) => {
                const maxClicks = Math.max(...monthlyData.map(d => d.clicks));
                const width = (data.clicks / maxClicks) * 100;
                return (
                  <div key={data.month} className="flex items-center space-x-4">
                    <span className="w-8 text-sm text-gray-600">{data.month}</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-purple-500 to-pink-500 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${width}%` }}
                      ></div>
                    </div>
                    <span className="w-16 text-sm font-medium text-gray-900">{data.clicks}</span>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Top Performing Products */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-8">
          <h3 className="text-xl font-semibold text-gray-900 mb-6">Top Performing Products</h3>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200">
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Product</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Brand</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Clicks</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Conversions</th>
                  <th className="text-left py-3 px-4 font-semibold text-gray-900">Revenue</th>
                </tr>
              </thead>
              <tbody>
                {topProducts.map((product, index) => (
                  <tr key={index} className="border-b border-gray-100 hover:bg-gray-50">
                    <td className="py-4 px-4">
                      <div className="font-medium text-gray-900">{product.name}</div>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-gray-600">{product.brand}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-gray-900">{product.clicks}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="text-sm text-gray-900">{product.conversions}</span>
                    </td>
                    <td className="py-4 px-4">
                      <span className="font-semibold text-green-600">{product.revenue}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Performance Insights */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-gradient-to-r from-purple-500 to-blue-500 rounded-2xl p-6 text-white">
            <Award className="h-8 w-8 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Performance Level</h3>
            <p className="text-2xl font-bold mb-2">Expert</p>
            <p className="opacity-90">Top 10% of affiliates</p>
          </div>

          <div className="bg-gradient-to-r from-green-500 to-teal-500 rounded-2xl p-6 text-white">
            <TrendingUp className="h-8 w-8 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Growth Rate</h3>
            <p className="text-2xl font-bold mb-2">+28.5%</p>
            <p className="opacity-90">Month over month</p>
          </div>

          <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-2xl p-6 text-white">
            <Target className="h-8 w-8 mb-4" />
            <h3 className="text-xl font-semibold mb-2">Monthly Goal</h3>
            <p className="text-2xl font-bold mb-2">85%</p>
            <p className="opacity-90">₹8,500 / ₹10,000</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;