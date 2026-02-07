// AI Agent logic for trading insights, risk assessment, and education

import { MarketData, Portfolio } from './mock-data';

export type AgentType = 'insight' | 'risk' | 'education';

export interface AgentContext {
    marketData: MarketData[];
    portfolio: Portfolio;
    userQuery: string;
}

// Insight Agent: Analyzes market trends and provides trading insights
export function generateInsightPrompt(context: AgentContext): string {
    const { marketData, portfolio, userQuery } = context;

    const marketSummary = marketData
        .map(m => `${m.symbol}: $${m.price} (${m.changePercent > 0 ? '+' : ''}${m.changePercent}%)`)
        .join(', ');

    return `You are an expert trading analyst AI assistant for Deriv traders.

Current Market Data:
${marketSummary}

User's Portfolio:
- Balance: $${portfolio.balance}
- Equity: $${portfolio.equity}
- Total P&L: $${portfolio.totalPnl} (${portfolio.totalPnlPercent.toFixed(2)}%)
- Open Positions: ${portfolio.positions.map(p => `${p.symbol} (${p.pnlPercent > 0 ? '+' : ''}${p.pnlPercent.toFixed(2)}%)`).join(', ')}

User Query: ${userQuery}

Provide a concise, actionable trading insight based on the current market conditions and the user's portfolio. Focus on:
1. Market trend analysis
2. Potential opportunities or risks
3. Specific recommendations

Keep your response under 150 words and be direct.`;
}

// Risk Agent: Assesses risk and provides warnings
export function generateRiskPrompt(context: AgentContext): string {
    const { portfolio, userQuery } = context;

    return `You are a risk management AI assistant for Deriv traders.

User's Portfolio:
- Balance: $${portfolio.balance}
- Equity: $${portfolio.equity}
- Total P&L: $${portfolio.totalPnl}
- Positions: ${portfolio.positions.map(p => `${p.symbol}: ${p.quantity} units @ $${p.entryPrice}`).join(', ')}

User Query: ${userQuery}

Analyze the risk in the user's query or current portfolio. Consider:
1. Position sizing and leverage
2. Diversification
3. Potential drawdown scenarios
4. Risk-reward ratios

Provide a clear risk assessment and any warnings. Keep it under 120 words.`;
}

// Education Agent: Provides educational tips and explanations
export function generateEducationPrompt(context: AgentContext): string {
    const { userQuery } = context;

    return `You are an educational AI assistant for Deriv traders.

User Query: ${userQuery}

Provide a clear, educational explanation related to the user's question. Focus on:
1. Key trading concepts
2. Best practices
3. Common mistakes to avoid
4. Practical examples

Make it beginner-friendly but informative. Keep it under 150 words.`;
}

// Determine which agent to use based on user query
export function selectAgent(query: string): AgentType {
    const lowerQuery = query.toLowerCase();

    // Risk-related keywords
    if (lowerQuery.match(/risk|danger|warning|safe|loss|drawdown|leverage/)) {
        return 'risk';
    }

    // Education-related keywords
    if (lowerQuery.match(/what is|how to|explain|learn|teach|understand|why/)) {
        return 'education';
    }

    // Default to insight for market analysis and trading queries
    return 'insight';
}

// Generate system prompt based on agent type
export function generateSystemPrompt(agentType: AgentType, context: AgentContext): string {
    switch (agentType) {
        case 'insight':
            return generateInsightPrompt(context);
        case 'risk':
            return generateRiskPrompt(context);
        case 'education':
            return generateEducationPrompt(context);
    }
}
