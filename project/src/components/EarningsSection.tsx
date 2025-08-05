import React from 'react';
import { TrendingUp, DollarSign, Calendar, Users } from 'lucide-react';

const EarningsSection = () => {
  return (
    <section className="py-20 bg-gradient-to-r from-purple-600 to-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Start Earning Today</h2>
          <p className="text-xl opacity-90 max-w-3xl mx-auto">
            Join thousands of successful affiliates who are earning consistent income through our platform
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
          <div className="text-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
              <TrendingUp className="h-10 w-10 mx-auto mb-4" />
              <h3 className="text-3xl font-bold mb-2">10%</h3>
              <p className="opacity-90">Maximum Commission</p>
            </div>
          </div>
          
          <div className="text-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
              <DollarSign className="h-10 w-10 mx-auto mb-4" />
              <h3 className="text-3xl font-bold mb-2">₹15,000+</h3>
              <p className="opacity-90">Monthly Potential</p>
            </div>
          </div>
          
          <div className="text-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
              <Calendar className="h-10 w-10 mx-auto mb-4" />
              <h3 className="text-3xl font-bold mb-2">Daily</h3>
              <p className="opacity-90">Payout Options</p>
            </div>
          </div>
          
          <div className="text-center">
            <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6">
              <Users className="h-10 w-10 mx-auto mb-4" />
              <h3 className="text-3xl font-bold mb-2">50K+</h3>
              <p className="opacity-90">Active Affiliates</p>
            </div>
          </div>
        </div>

        <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8">
          <h3 className="text-2xl font-bold text-center mb-8">How Much Can You Earn?</h3>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="bg-white/20 rounded-2xl p-6">
                <h4 className="text-lg font-semibold mb-2">Beginner</h4>
                <p className="text-3xl font-bold mb-2">₹2,000-5,000</p>
                <p className="opacity-90">First month earnings</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white/30 rounded-2xl p-6 border-2 border-white/50">
                <h4 className="text-lg font-semibold mb-2">Intermediate</h4>
                <p className="text-3xl font-bold mb-2">₹8,000-12,000</p>
                <p className="opacity-90">After 3-6 months</p>
              </div>
            </div>
            
            <div className="text-center">
              <div className="bg-white/20 rounded-2xl p-6">
                <h4 className="text-lg font-semibold mb-2">Expert</h4>
                <p className="text-3xl font-bold mb-2">₹15,000+</p>
                <p className="opacity-90">Experienced affiliates</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default EarningsSection;