# Saros DLMM Demo Application

A comprehensive portfolio management and analytics dashboard for Saros DLMM (Dynamic Liquidity Market Maker) positions on Solana.

## 🚀 Features

### 📊 Portfolio Analytics
- **Real-time Portfolio Tracking**: Monitor total value, fees earned, and performance metrics
- **Performance Charts**: Visualize portfolio performance over time with interactive charts
- **Position Breakdown**: Detailed breakdown of liquidity positions across different pools
- **APR Comparison**: Compare returns across different DLMM positions

### 💰 LP Position Management
- **Position Overview**: View all your active DLMM liquidity positions
- **Create New Positions**: Add liquidity to DLMM pools with customizable price ranges
- **Position Details**: Deep dive into individual position metrics and performance
- **Liquidity Management**: Add or remove liquidity from existing positions

### ⚖️ Advanced Rebalancing Tools
- **Auto-Rebalancing Strategies**: Set up automated rebalancing based on:
  - Price deviation triggers
  - Time-based intervals
  - Performance thresholds
- **Manual Rebalancing**: Manually adjust position ranges and liquidity distribution
- **Strategy Templates**: Pre-configured strategies for different risk profiles
- **Rebalancing History**: Track all rebalancing activities and their impact

### 🔒 Wallet Integration
- **Multiple Wallet Support**: Phantom, Solflare, and other Solana wallets
- **Secure Connection**: Industry-standard wallet adapter integration
- **Network Support**: Mainnet, Devnet, and Testnet compatibility

## 🛠️ Technology Stack

- **Frontend**: Next.js 15 with TypeScript and Tailwind CSS
- **Blockchain**: Solana Web3.js and Wallet Adapter
- **DLMM Integration**: Saros DLMM SDK and Saros SDK
- **State Management**: React Hooks with custom DLMM hooks
- **Styling**: Tailwind CSS with dark mode support

## 📦 Installation

### Prerequisites
- Node.js 18+ and npm
- A Solana wallet (Phantom, Solflare, etc.)
- Some SOL for transaction fees

### Setup

1. **Clone the repository**
   ```bash
   git clone https://github.com/yourusername/saros-dlmm-demo.git
   cd saros-dlmm-demo
   ```

2. **Install dependencies**
   ```bash
   npm install --legacy-peer-deps
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
src/
├── app/                    # Next.js app directory
│   ├── globals.css        # Global styles
│   ├── layout.tsx         # Root layout
│   └── page.tsx          # Home page
├── components/            # React components
│   ├── AnalyticsDashboard.tsx    # Portfolio analytics
│   ├── Dashboard.tsx             # Main dashboard
│   ├── LPPositionManager.tsx     # Position management
│   ├── Navbar.tsx               # Navigation bar
│   ├── RebalancingTools.tsx     # Rebalancing features
│   ├── WalletButton.tsx         # Wallet connect button
│   └── WalletProvider.tsx       # Wallet context provider
└── hooks/                 # Custom React hooks
    └── useDLMM.ts        # DLMM SDK integration hooks
```

## 🔧 Configuration

### Environment Variables
Create a `.env.local` file in the root directory:

```env
# Solana RPC Configuration (optional)
NEXT_PUBLIC_RPC_ENDPOINT=https://api.mainnet-beta.solana.com

# Network Configuration
NEXT_PUBLIC_NETWORK=mainnet-beta
```

### Wallet Configuration
The app supports multiple Solana wallets out of the box:
- Phantom
- Solflare
- Additional wallets can be added in `src/components/WalletProvider.tsx`

## 🎯 Usage

### Getting Started
1. **Connect Your Wallet**: Click the "Connect Wallet" button in the top-right corner
2. **View Positions**: Navigate to the "LP Positions" tab to see your current DLMM positions
3. **Analyze Performance**: Switch to "Analytics" for detailed portfolio insights
4. **Set Up Rebalancing**: Use "Rebalancing" tools for automated or manual position management

### Creating a New Position
1. Go to LP Positions tab
2. Click "New Position" or the "+" card
3. Select a DLMM pool
4. Set your price range and liquidity amounts
5. Confirm the transaction in your wallet

### Setting Up Auto-Rebalancing
1. Navigate to Rebalancing > Auto tab
2. Choose a rebalancing strategy
3. Configure trigger parameters
4. Enable the strategy

## 📊 SDK Integration

This demo showcases integration with Saros SDKs:

### DLMM SDK Usage
```typescript
import { DLMM } from '@saros-finance/dlmm-sdk';
import { Connection } from '@solana/web3.js';

// Create DLMM instance
const connection = new Connection('https://api.mainnet-beta.solana.com');
const dlmm = await DLMM.create(connection, lbPairPubkey);

// Get user positions
const positions = await dlmm.getUserPositions(userPubkey);

// Add liquidity
const addLiquidityTx = await dlmm.addLiquidity({
  user: userPubkey,
  totalXAmount: xAmount,
  totalYAmount: yAmount,
  activeId: activeBinId,
  maxActiveBinSlippage: 5,
});
```

### Custom Hooks
```typescript
// Use custom hooks for easy SDK integration
const { positions, loading, error } = useDLMMPositions();
const { pools } = useDLMMPools();
```

## 🎨 Customization

### Styling
- **Tailwind CSS**: All components use Tailwind for styling
- **Dark Mode**: Full dark mode support with system preference detection
- **Responsive Design**: Mobile-first responsive design

### Adding New Features
1. **New Components**: Add to `src/components/`
2. **SDK Integration**: Extend hooks in `src/hooks/useDLMM.ts`
3. **Styling**: Use Tailwind classes with the existing design system

## 🚀 Deployment

### Vercel (Recommended)
1. Push your code to GitHub
2. Connect your repository to Vercel
3. Deploy with automatic builds

### Other Platforms
```bash
# Build for production
npm run build

# Start production server
npm start
```

## 🏆 Hackathon Ready

This demo is designed to be a strong foundation for hackathon projects:

### Ready-to-Use Features
- ✅ Wallet integration
- ✅ DLMM SDK integration
- ✅ Modern UI/UX
- ✅ Mobile responsive
- ✅ Dark mode
- ✅ TypeScript

### Extensible Architecture
- 🔧 Modular component structure
- 🔧 Custom hooks for SDK integration
- 🔧 Easy to add new features
- 🔧 Well-documented codebase

### Potential Extensions
- **Advanced Trading**: Implement limit orders and stop-loss
- **Social Features**: Add social trading and copy trading
- **AI/ML**: Integrate AI-powered rebalancing strategies
- **Cross-Chain**: Extend to other blockchains
- **Mobile App**: Build React Native version

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch: `git checkout -b feature-name`
3. Commit changes: `git commit -m 'Add feature'`
4. Push to branch: `git push origin feature-name`
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🔗 Links

- **Saros Finance**: [https://saros.finance](https://saros.finance)
- **Saros Documentation**: [Saros Docs](https://docs.saros.finance)
- **DLMM SDK**: [@saros-finance/dlmm-sdk](https://www.npmjs.com/package/@saros-finance/dlmm-sdk)
- **Saros SDK**: [@saros-finance/sdk](https://www.npmjs.com/package/@saros-finance/sdk)
- **Discord**: [Saros Dev Station](https://discord.gg/saros)

## ⚠️ Disclaimer

This is a demo application for educational and development purposes. Always verify transactions and amounts before confirming on mainnet. Use at your own risk.

---

Built with ❤️ for the Saros ecosystem and $100K hackathon

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
