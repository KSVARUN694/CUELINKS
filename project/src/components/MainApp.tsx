import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import Header from './Header';
import Hero from './Hero';
import Dashboard from './Dashboard';
import BrandPartners from './BrandPartners';
import Features from './Features';
import EarningsSection from './EarningsSection';
import LinkGenerator from './LinkGenerator';
import Analytics from './Analytics';
import Footer from './Footer';

const MainApp = () => {
  const [currentView, setCurrentView] = useState('dashboard');

  const renderContent = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'analytics':
        return <Analytics />;
      case 'links':
        return <LinkGenerator />;
      default:
        return (
          <>
            <Hero />
            <BrandPartners />
            <Features />
            <EarningsSection />
            <Dashboard />
          </>
        );
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <Header currentView={currentView} setCurrentView={setCurrentView} />
      <main>
        {renderContent()}
      </main>
      <Footer />
    </div>
  );
};

export default MainApp;