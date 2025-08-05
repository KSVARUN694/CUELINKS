import React from 'react';
import { Store, Smartphone, ShoppingBag, Zap, Truck, Heart } from 'lucide-react';

const BrandPartners = () => {
  const brands = [
    {
      name: 'Amazon India',
      logo: 'https://images.pexels.com/photos/6214479/pexels-photo-6214479.jpeg?auto=compress&cs=tinysrgb&w=200&h=100',
      commission: '8-12%',
      products: '10M+',
      icon: ShoppingBag,
      color: 'from-orange-500 to-yellow-500'
    },
    {
      name: 'Flipkart',
      logo: 'https://images.pexels.com/photos/5632402/pexels-photo-5632402.jpeg?auto=compress&cs=tinysrgb&w=200&h=100',
      commission: '6-10%',
      products: '8M+',
      icon: Store,
      color: 'from-blue-500 to-indigo-500'
    },
    {
      name: 'Myntra',
      logo: 'https://images.pexels.com/photos/5709661/pexels-photo-5709661.jpeg?auto=compress&cs=tinysrgb&w=200&h=100',
      commission: '5-15%',
      products: '5M+',
      icon: Heart,
      color: 'from-pink-500 to-rose-500'
    },
    {
      name: 'Ajio',
      logo: 'https://images.pexels.com/photos/5709662/pexels-photo-5709662.jpeg?auto=compress&cs=tinysrgb&w=200&h=100',
      commission: '4-12%',
      products: '3M+',
      icon: Smartphone,
      color: 'from-purple-500 to-violet-500'
    },
    {
      name: 'Nykaa',
      logo: 'https://images.pexels.com/photos/5709663/pexels-photo-5709663.jpeg?auto=compress&cs=tinysrgb&w=200&h=100',
      commission: '8-18%',
      products: '2M+',
      icon: Heart,
      color: 'from-green-500 to-emerald-500'
    },
    {
      name: 'BigBasket',
      logo: 'https://images.pexels.com/photos/5709664/pexels-photo-5709664.jpeg?auto=compress&cs=tinysrgb&w=200&h=100',
      commission: '3-8%',
      products: '1M+',
      icon: Truck,
      color: 'from-red-500 to-orange-500'
    }
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Partner with India's Top Brands
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Access affiliate programs from leading e-commerce platforms and rural technology brands, 
            all from one unified dashboard
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {brands.map((brand, index) => {
            const Icon = brand.icon;
            return (
              <div
                key={index}
                className="bg-white border border-gray-200 rounded-2xl p-6 hover:shadow-xl transition-all duration-300 group"
              >
                <div className="flex items-center justify-between mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${brand.color} rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">Commission</p>
                    <p className="font-semibold text-green-600">{brand.commission}</p>
                  </div>
                </div>
                
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{brand.name}</h3>
                <p className="text-gray-600 mb-4">{brand.products} products available</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-sm bg-blue-100 text-blue-700 px-3 py-1 rounded-full">
                    Active Partner
                  </span>
                  <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                    View Products →
                  </button>
                </div>
              </div>
            );
          })}
        </div>

        <div className="bg-gradient-to-r from-blue-600 to-green-600 rounded-3xl p-8 text-white text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to Start Earning?</h3>
          <p className="text-lg opacity-90 mb-6">
            Join thousands of affiliates earning up to ₹15,000+ monthly with Rural Tech Store
          </p>
          <button className="bg-white text-blue-600 px-8 py-3 rounded-xl font-semibold hover:bg-gray-100 transition-all duration-200">
            Get Started Now
          </button>
        </div>
      </div>
    </section>
  );
};

export default BrandPartners;