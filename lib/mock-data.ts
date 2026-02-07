// Mock data generators for trading simulation

export interface MarketData {
  symbol: string;
  price: number;
  change: number;
  changePercent: number;
  volume: number;
  high24h: number;
  low24h: number;
  trend: 'up' | 'down' | 'neutral';
}

export interface PortfolioPosition {
  symbol: string;
  quantity: number;
  entryPrice: number;
  currentPrice: number;
  pnl: number;
  pnlPercent: number;
}

export interface Portfolio {
  balance: number;
  equity: number;
  positions: PortfolioPosition[];
  totalPnl: number;
  totalPnlPercent: number;
}

// Generate random price movement
function randomPriceChange(basePrice: number, volatility: number = 0.02): number {
  const change = (Math.random() - 0.5) * 2 * volatility * basePrice;
  return basePrice + change;
}

// Mock market data
const SYMBOLS = [
  { symbol: 'EUR/USD', basePrice: 1.0850 },
  { symbol: 'GBP/USD', basePrice: 1.2650 },
  { symbol: 'USD/JPY', basePrice: 148.50 },
  { symbol: 'BTC/USD', basePrice: 42500 },
  { symbol: 'ETH/USD', basePrice: 2250 },
  { symbol: 'Gold', basePrice: 2050 },
];

export function generateMarketData(): MarketData[] {
  return SYMBOLS.map(({ symbol, basePrice }) => {
    const price = randomPriceChange(basePrice, 0.015);
    const previousPrice = basePrice;
    const change = price - previousPrice;
    const changePercent = (change / previousPrice) * 100;
    
    return {
      symbol,
      price: Number(price.toFixed(symbol.includes('JPY') ? 2 : 4)),
      change: Number(change.toFixed(4)),
      changePercent: Number(changePercent.toFixed(2)),
      volume: Math.floor(Math.random() * 1000000) + 500000,
      high24h: Number((price * 1.02).toFixed(4)),
      low24h: Number((price * 0.98).toFixed(4)),
      trend: changePercent > 0.5 ? 'up' : changePercent < -0.5 ? 'down' : 'neutral',
    };
  });
}

export function generatePortfolio(): Portfolio {
  const positions: PortfolioPosition[] = [
    {
      symbol: 'EUR/USD',
      quantity: 10000,
      entryPrice: 1.0820,
      currentPrice: 1.0850,
      pnl: 30,
      pnlPercent: 0.28,
    },
    {
      symbol: 'BTC/USD',
      quantity: 0.5,
      entryPrice: 41000,
      currentPrice: 42500,
      pnl: 750,
      pnlPercent: 3.66,
    },
  ];

  const totalPnl = positions.reduce((sum, pos) => sum + pos.pnl, 0);
  const balance = 10000;
  const equity = balance + totalPnl;

  return {
    balance,
    equity,
    positions,
    totalPnl,
    totalPnlPercent: (totalPnl / balance) * 100,
  };
}

// Simulated real-time updates
export function subscribeToMarketUpdates(callback: (data: MarketData[]) => void) {
  const interval = setInterval(() => {
    callback(generateMarketData());
  }, 3000); // Update every 3 seconds

  return () => clearInterval(interval);
}
