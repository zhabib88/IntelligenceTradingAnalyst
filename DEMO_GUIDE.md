# Deriv AI Trading Copilot - Setup & Demo Guide

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ installed
- OpenAI API key (for AI features)

### Installation & Setup

1. **Navigate to the project directory:**
   ```bash
   cd "c:/Users/ZafarHabib/Deriv/Intelligent Trading Analyst/deriv-ai-copilot"
   ```

2. **Configure Environment Variables:**
   - Open `.env.local` file
   - Add your OpenAI API key:
     ```
     OPENAI_API_KEY=your_openai_api_key_here
     ```
   - Other variables (LiveKit, Supabase) are optional for this demo

3. **Start the Development Server:**
   ```bash
   npm run dev
   ```

4. **Open the Application:**
   - Navigate to: http://localhost:3000
   - The application should load with the dashboard and chat interface

---

## 🎯 Demo Scenarios

### Scenario 1: Market Insight Analysis
**Objective:** Test the Insight Agent's ability to analyze market trends

**Steps:**
1. In the chat interface, type: **"Should I buy EUR/USD?"**
2. Press Send or hit Enter
3. **Expected Result:** The AI should provide:
   - Current EUR/USD price and trend analysis
   - Market sentiment based on mock data
   - Specific recommendation (buy/hold/sell)
   - Reasoning based on technical indicators

### Scenario 2: Risk Assessment
**Objective:** Test the Risk Agent's ability to identify portfolio risks

**Steps:**
1. Type: **"What are the risks in my current portfolio?"**
2. **Expected Result:** The AI should:
   - Analyze your open positions (EUR/USD and BTC/USD)
   - Identify concentration risk
   - Warn about volatility exposure
   - Suggest diversification strategies

### Scenario 3: Educational Query
**Objective:** Test the Education Agent's explanatory capabilities

**Steps:**
1. Type: **"Explain leverage to me"**
2. **Expected Result:** The AI should:
   - Provide a clear, beginner-friendly explanation
   - Include practical examples
   - Mention risks and best practices
   - Keep the response concise and actionable

---

## 🔍 Features to Verify

### Dashboard Components

#### Portfolio Card (Left Column)
- ✅ Displays current balance ($10,000)
- ✅ Shows equity with P&L
- ✅ Lists open positions with percentage gains/losses
- ✅ Uses gradient blue background with white text

#### Market Overview (Left Column)
- ✅ Shows 6 trading pairs (EUR/USD, GBP/USD, USD/JPY, BTC/USD, ETH/USD, Gold)
- ✅ Displays real-time prices (updates every 3 seconds)
- ✅ Shows price change percentage with trend indicators
- ✅ Color-coded: Green (up), Red (down), Gray (neutral)

#### Chat Interface (Right Column)
- ✅ Welcome message with suggested prompts
- ✅ Message history with user/AI avatars
- ✅ Streaming AI responses
- ✅ Loading indicator while AI is thinking
- ✅ Input field with send button

### Real-Time Features
- ✅ Market prices update automatically every 3 seconds
- ✅ Portfolio P&L recalculates based on price changes
- ✅ Live indicator in header shows "Live" status

---

## 🧪 Testing Checklist

### Basic Functionality
- [ ] Application loads without errors
- [ ] All components render correctly
- [ ] No console errors in browser DevTools
- [ ] Responsive layout works on different screen sizes

### AI Chat Features
- [ ] Chat accepts user input
- [ ] AI responds to queries
- [ ] Responses are contextually relevant
- [ ] Different agent types activate based on query
- [ ] Streaming works (text appears gradually)

### Data Simulation
- [ ] Market prices update every 3 seconds
- [ ] Price changes are realistic (small fluctuations)
- [ ] Portfolio P&L updates accordingly
- [ ] Trend indicators (up/down/neutral) work correctly

---

## 🛠️ Troubleshooting

### Issue: "Failed to process chat request"
**Solution:** Ensure your OpenAI API key is set in `.env.local`

### Issue: Market data not updating
**Solution:** Check browser console for errors. Refresh the page.

### Issue: Build errors
**Solution:** Run `npm install` to ensure all dependencies are installed

### Issue: Port 3000 already in use
**Solution:** Either:
- Stop the other process using port 3000
- Or modify `package.json` to use a different port

---

## 📊 Architecture Overview

### Tech Stack
- **Frontend:** Next.js 14 (App Router), React, Tailwind CSS
- **AI:** Vercel AI SDK, OpenAI GPT-4o-mini
- **Icons:** Lucide React
- **Data:** Mock data generators (simulated real-time updates)

### Multi-Agent System
1. **Insight Agent:** Market analysis and trading recommendations
2. **Risk Agent:** Portfolio risk assessment and warnings
3. **Education Agent:** Trading concepts and explanations

The system automatically selects the appropriate agent based on keywords in the user's query.

---

## 🎨 UI/UX Highlights

- **Modern Design:** Gradient backgrounds, smooth transitions
- **Real-time Updates:** Live market data simulation
- **Responsive Layout:** Works on desktop and tablet
- **Intuitive Chat:** Suggested prompts for quick start
- **Visual Feedback:** Loading states, animations, color-coded trends

---

## 📝 Next Steps

### For Production Deployment
1. Replace mock data with real Deriv API integration
2. Implement actual LiveKit for voice/video features
3. Add Supabase for user authentication and data persistence
4. Implement proper error handling and logging
5. Add comprehensive test coverage
6. Deploy to Vercel or similar platform

### Potential Enhancements
- Historical price charts
- Trade execution interface
- Portfolio analytics dashboard
- Multi-language support
- Mobile app version
- Advanced risk metrics

---

## 🔗 Resources

- [Next.js Documentation](https://nextjs.org/docs)
- [Vercel AI SDK](https://sdk.vercel.ai/docs)
- [OpenAI API](https://platform.openai.com/docs)
- [Tailwind CSS](https://tailwindcss.com/docs)

---

**Built with ❤️ for Deriv Traders**
