# Deriv AI Trading Copilot

An intelligent AI-powered trading assistant for Deriv traders, providing real-time market insights, risk assessments, and educational guidance.

## 🌟 Features

- **Multi-Agent AI System**: Specialized agents for insights, risk analysis, and education
- **Real-Time Market Data**: Live price updates for major trading pairs
- **Portfolio Tracking**: Monitor your positions and P&L in real-time
- **Interactive Chat Interface**: Natural language conversations with AI copilot
- **Modern UI**: Beautiful, responsive design with Tailwind CSS

## 🚀 Quick Start

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Configure Environment:**
   - Copy `.env.local.example` to `.env.local`
   - Add your OpenAI API key to `.env.local`

3. **Run Development Server:**
   ```bash
   npm run dev
   ```

4. **Open Application:**
   - Navigate to http://localhost:3000

## 📖 Documentation

See [DEMO_GUIDE.md](./DEMO_GUIDE.md) for detailed setup instructions, demo scenarios, and testing guidelines.

## 🛠️ Tech Stack

- **Framework:** Next.js 14 (App Router)
- **AI:** Vercel AI SDK + OpenAI GPT-4o-mini
- **Styling:** Tailwind CSS
- **Icons:** Lucide React
- **Language:** TypeScript

## 🎯 Demo Scenarios

Try these queries in the chat:
- "Should I buy EUR/USD?"
- "What are the risks in my portfolio?"
- "Explain leverage to me"

## 📁 Project Structure

```
deriv-ai-copilot/
├── app/
│   ├── api/chat/          # AI chat endpoint
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Main dashboard
├── components/
│   ├── chat/              # Chat interface
│   └── dashboard/         # Portfolio & market components
├── lib/
│   ├── agents.ts          # Multi-agent logic
│   ├── mock-data.ts       # Data simulation
│   └── utils.ts           # Utility functions
└── DEMO_GUIDE.md          # Detailed documentation
```

## 🔑 Environment Variables

Required:
- `OPENAI_API_KEY` - Your OpenAI API key

Optional (for future features):
- `LIVEKIT_API_KEY` - LiveKit API key
- `LIVEKIT_API_SECRET` - LiveKit API secret
- `NEXT_PUBLIC_SUPABASE_URL` - Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY` - Supabase anon key

## 📝 License

MIT

## 🤝 Contributing

This is a prototype/demo application. For production use, integrate with real Deriv APIs and implement proper authentication and data persistence.

---

**Built for Deriv Traders** 🚀
