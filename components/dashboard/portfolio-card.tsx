'use client';

import { Portfolio } from '@/lib/mock-data';
import { formatCurrency, formatPercent } from '@/lib/utils';
import { Wallet, TrendingUp } from 'lucide-react';

interface PortfolioCardProps {
    portfolio: Portfolio;
}

export default function PortfolioCard({ portfolio }: PortfolioCardProps) {
    return (
        <div className="bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg shadow-lg p-6 text-white">
            <div className="flex items-center gap-2 mb-4">
                <Wallet className="w-6 h-6" />
                <h2 className="text-xl font-bold">Your Portfolio</h2>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-6">
                <div>
                    <div className="text-blue-200 text-sm mb-1">Balance</div>
                    <div className="text-2xl font-bold">{formatCurrency(portfolio.balance)}</div>
                </div>
                <div>
                    <div className="text-blue-200 text-sm mb-1">Equity</div>
                    <div className="text-2xl font-bold">{formatCurrency(portfolio.equity)}</div>
                </div>
            </div>

            <div className="bg-white/10 rounded-lg p-4 backdrop-blur-sm">
                <div className="flex items-center justify-between mb-2">
                    <span className="text-blue-100">Total P&L</span>
                    <TrendingUp className="w-5 h-5" />
                </div>
                <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold">
                        {formatCurrency(portfolio.totalPnl)}
                    </span>
                    <span
                        className={`text-lg font-semibold ${portfolio.totalPnlPercent >= 0 ? 'text-green-300' : 'text-red-300'
                            }`}
                    >
                        {formatPercent(portfolio.totalPnlPercent)}
                    </span>
                </div>
            </div>

            <div className="mt-4 space-y-2">
                <div className="text-sm text-blue-200">Open Positions</div>
                {portfolio.positions.map((position) => (
                    <div
                        key={position.symbol}
                        className="flex items-center justify-between bg-white/5 rounded p-2"
                    >
                        <span className="font-medium">{position.symbol}</span>
                        <span
                            className={`font-semibold ${position.pnlPercent >= 0 ? 'text-green-300' : 'text-red-300'
                                }`}
                        >
                            {formatPercent(position.pnlPercent)}
                        </span>
                    </div>
                ))}
            </div>
        </div>
    );
}
