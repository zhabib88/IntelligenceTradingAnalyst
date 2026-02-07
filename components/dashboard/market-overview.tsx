'use client';

import { MarketData } from '@/lib/mock-data';
import { formatCurrency, formatPercent } from '@/lib/utils';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';

interface MarketOverviewProps {
    marketData: MarketData[];
}

export default function MarketOverview({ marketData }: MarketOverviewProps) {
    return (
        <div className="bg-white rounded-lg shadow-md p-6">
            <h2 className="text-xl font-bold mb-4 text-gray-800">Market Overview</h2>
            <div className="space-y-3">
                {marketData.map((market) => (
                    <div
                        key={market.symbol}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                    >
                        <div className="flex-1">
                            <div className="font-semibold text-gray-800">{market.symbol}</div>
                            <div className="text-sm text-gray-500">
                                Vol: {(market.volume / 1000000).toFixed(2)}M
                            </div>
                        </div>
                        <div className="flex-1 text-center">
                            <div className="font-mono text-lg text-gray-900">
                                {formatCurrency(market.price, market.symbol.includes('JPY') ? 2 : 4)}
                            </div>
                        </div>
                        <div className="flex-1 text-right">
                            <div
                                className={`flex items-center justify-end gap-1 font-semibold ${market.trend === 'up'
                                        ? 'text-green-600'
                                        : market.trend === 'down'
                                            ? 'text-red-600'
                                            : 'text-gray-600'
                                    }`}
                            >
                                {market.trend === 'up' && <TrendingUp className="w-4 h-4" />}
                                {market.trend === 'down' && <TrendingDown className="w-4 h-4" />}
                                {market.trend === 'neutral' && <Minus className="w-4 h-4" />}
                                <span>{formatPercent(market.changePercent)}</span>
                            </div>
                            <div className="text-sm text-gray-500">
                                {formatCurrency(market.change, 4)}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
