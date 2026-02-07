import { openai } from '@ai-sdk/openai';
import { streamText } from 'ai';
import { generateMarketData, generatePortfolio } from '@/lib/mock-data';
import { selectAgent, generateSystemPrompt } from '@/lib/agents';

// Allow streaming responses up to 30 seconds
export const maxDuration = 30;

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();

        // Get the latest user message
        const lastMessage = messages[messages.length - 1];
        const userQuery = lastMessage.content;

        // Generate current market context
        const marketData = generateMarketData();
        const portfolio = generatePortfolio();

        // Select appropriate agent based on query
        const agentType = selectAgent(userQuery);

        // Generate context-aware system prompt
        const systemPrompt = generateSystemPrompt(agentType, {
            marketData,
            portfolio,
            userQuery,
        });

        // Stream AI response using Vercel AI SDK
        const result = streamText({
            model: openai('gpt-4o-mini'),
            messages: [
                { role: 'system', content: systemPrompt },
                ...messages,
            ],
            temperature: 0.7,
            maxTokens: 500,
        });

        return result.toDataStreamResponse();
    } catch (error) {
        console.error('Chat API Error:', error);
        return new Response(
            JSON.stringify({
                error: 'Failed to process chat request',
                details: error instanceof Error ? error.message : 'Unknown error'
            }),
            {
                status: 500,
                headers: { 'Content-Type': 'application/json' }
            }
        );
    }
}
