'use client';

import { useState, useEffect } from 'react';
import MarketOverview from '@/components/dashboard/market-overview';
import PortfolioCard from '@/components/dashboard/portfolio-card';
import ChatInterface from '@/components/chat/chat-interface';
import { generateMarketData, generatePortfolio, subscribeToMarketUpdates, type MarketData, type Portfolio } from '@/lib/mock-data';
import { Activity, TrendingUp } from 'lucide-react';

export default function Home() {
  const [marketData, setMarketData] = useState<MarketData[]>([]);
  const [portfolio, setPortfolio] = useState<Portfolio | null>(null);

  useEffect(() => {
    // Initial data load
    setMarketData(generateMarketData());
    setPortfolio(generatePortfolio());

    // Subscribe to real-time updates
    const unsubscribe = subscribeToMarketUpdates((data) => {
      setMarketData(data);
    });

    return () => unsubscribe();
  }, []);

  if (!portfolio) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <Activity className="w-12 h-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-gray-600">Loading your trading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Deriv AI Copilot</h1>
                <p className="text-sm text-gray-500">Intelligent Trading Assistant</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <span className="text-sm text-gray-600">Live</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Portfolio & Market */}
          <div className="lg:col-span-1 space-y-6">
            <PortfolioCard portfolio={portfolio} />
            <MarketOverview marketData={marketData} />
          </div>

          {/* Right Column - Chat Interface */}
          <div className="lg:col-span-2 h-[calc(100vh-12rem)]">
            <ChatInterface />
          </div>
        </div>
      </main>
    </div>
  );
}
