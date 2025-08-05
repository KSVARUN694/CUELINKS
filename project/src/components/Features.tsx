import React from 'react';
import { Link, Target, BarChart3, Smartphone, Users, Zap, Shield, Award } from 'lucide-react';

const Features = () => {
  const features = [
    {
      icon: Link,
      title: 'Instant Link Generation',
      description: 'Create affiliate links in seconds with our advanced link generation tool',
      color: 'bg-blue-500'
    },
    {
      icon: Target,
      title: 'Multi-Brand Access',
      description: 'Access all major Indian e-commerce brands from one unified dashboard',
      color: 'bg-purple-500'
    },
    {
      icon: BarChart3,
      title: 'Real-Time Analytics',
      description: 'Track your performance with detailed analytics and conversion metrics',
      color: 'bg-green-500'
    },
    {
      icon: Smartphone,
      title: 'Mobile-Friendly',
      description: 'Manage your affiliate business on-the-go with our mobile-optimized platform',
      color: 'bg-orange-500'
    },
    {
      icon: Users,
      title: 'Community Support',
      description: 'Connect with other affiliates and learn from successful marketers',
      color: 'bg-pink-500'
    },
    {
      icon: Zap,
      title: 'Instant Payouts',
      description: 'Get your earnings transferred directly to your bank account',
      color: 'bg-red-500'
    },
    {
      icon: Shield,
      title: 'Secure Platform',
      description: 'Your data and earnings are protected with enterprise-grade security',
      color: 'bg-indigo-500'
    },
    {
      icon: Award,
      title: 'Performance Rewards',
      description: 'Earn higher commissions and bonuses based on your performance',
      color: 'bg-teal-500'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Everything You Need to Succeed
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Our comprehensive platform provides all the tools and features you need to build a successful affiliate marketing business
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 group"
              >
                <div className={`w-12 h-12 ${feature.color} rounded-xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}>
                  <Icon className="h-6 w-6 text-white" />
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                <p className="text-gray-600 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;