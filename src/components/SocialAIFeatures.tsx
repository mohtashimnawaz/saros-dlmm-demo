'use client';

import { useState, useEffect } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { useDLMMPositions, useDLMMPools, PoolInfo } from '../hooks/useDLMM';

interface TraderProfile {
  id: string;
  name: string;
  avatar: string;
  totalPnl: number;
  winRate: number;
  followers: number;
  following: number;
  verified: boolean;
  strategies: number;
  avgReturn: number;
}

interface Strategy {
  id: string;
  name: string;
  description: string;
  creator: TraderProfile;
  performance: number;
  followers: number;
  riskLevel: 'low' | 'medium' | 'high';
  category: 'defi' | 'yield' | 'arbitrage' | 'scalping';
  minAmount: number;
  isActive: boolean;
}

interface AIInsight {
  id: string;
  type: 'rebalance' | 'opportunity' | 'risk' | 'market';
  title: string;
  description: string;
  confidence: number;
  action?: string;
  timestamp: Date;
  priority: 'low' | 'medium' | 'high';
}

export default function SocialAIFeatures() {
  const { connected } = useWallet();
  const { positions } = useDLMMPositions();
  const { pools } = useDLMMPools();
  const [activeTab, setActiveTab] = useState<'social' | 'ai' | 'leaderboard' | 'copy-trading'>('social');
  const [topTraders, setTopTraders] = useState<TraderProfile[]>([]);
  const [strategies, setStrategies] = useState<Strategy[]>([]);
  const [aiInsights, setAIInsights] = useState<AIInsight[]>([]);

  // Mock data for demonstration
  useEffect(() => {
    setTopTraders([
      {
        id: '1',
        name: 'DeFi_Wizard',
        avatar: '🧙‍♂️',
        totalPnl: 45670.23,
        winRate: 78.5,
        followers: 1250,
        following: 87,
        verified: true,
        strategies: 5,
        avgReturn: 23.4,
      },
      {
        id: '2',
        name: 'YieldHunter',
        avatar: '🎯',
        totalPnl: 32450.15,
        winRate: 82.1,
        followers: 892,
        following: 134,
        verified: true,
        strategies: 3,
        avgReturn: 18.7,
      },
      {
        id: '3',
        name: 'ArbitrageKing',
        avatar: '👑',
        totalPnl: 67890.88,
        winRate: 74.2,
        followers: 2100,
        following: 45,
        verified: true,
        strategies: 8,
        avgReturn: 31.2,
      },
    ]);

    setStrategies([
      {
        id: '1',
        name: 'DLMM Yield Maximizer',
        description: 'Automated rebalancing strategy focused on maximizing LP rewards in volatile markets',
        creator: {
          id: '1',
          name: 'DeFi_Wizard',
          avatar: '🧙‍♂️',
          totalPnl: 45670.23,
          winRate: 78.5,
          followers: 1250,
          following: 87,
          verified: true,
          strategies: 5,
          avgReturn: 23.4,
        },
        performance: 127.5,
        followers: 342,
        riskLevel: 'medium',
        category: 'yield',
        minAmount: 1000,
        isActive: true,
      },
      {
        id: '2',
        name: 'Cross-DEX Arbitrage',
        description: 'High-frequency arbitrage between different DEXs using flash loans',
        creator: {
          id: '3',
          name: 'ArbitrageKing',
          avatar: '👑',
          totalPnl: 67890.88,
          winRate: 74.2,
          followers: 2100,
          following: 45,
          verified: true,
          strategies: 8,
          avgReturn: 31.2,
        },
        performance: 89.3,
        followers: 156,
        riskLevel: 'high',
        category: 'arbitrage',
        minAmount: 5000,
        isActive: true,
      },
    ]);

    setAIInsights([
      {
        id: '1',
        type: 'rebalance',
        title: 'Rebalancing Recommended',
        description: 'Your SOL/USDC position is 15% outside optimal range. Consider rebalancing to maximize fees.',
        confidence: 87,
        action: 'Rebalance Now',
        timestamp: new Date(Date.now() - 30 * 60 * 1000),
        priority: 'high',
      },
      {
        id: '2',
        type: 'opportunity',
        title: 'New Arbitrage Opportunity',
        description: 'Price discrepancy detected between Raydium and Orca for USDT/USDC pair (0.23% spread)',
        confidence: 94,
        action: 'Execute Trade',
        timestamp: new Date(Date.now() - 45 * 60 * 1000),
        priority: 'medium',
      },
      {
        id: '3',
        type: 'market',
        title: 'Market Volatility Alert',
        description: 'Increased volatility expected in the next 4 hours based on on-chain metrics and sentiment analysis',
        confidence: 76,
        timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
        priority: 'medium',
      },
      {
        id: '4',
        type: 'risk',
        title: 'Impermanent Loss Warning',
        description: 'Your RAY/SOL position showing 8.3% impermanent loss. Consider hedging or exit strategy.',
        confidence: 91,
        action: 'View Options',
        timestamp: new Date(Date.now() - 1 * 60 * 60 * 1000),
        priority: 'high',
      },
    ]);
  }, []);

  if (!connected) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Connect Your Wallet</h3>
        <p className="text-gray-600 dark:text-gray-400">
          Connect your wallet to access social trading features and AI insights
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Social Trading & AI</h2>
        <div className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
          {[
            { key: 'social', label: 'Social Feed', icon: '📱' },
            { key: 'ai', label: 'AI Insights', icon: '🤖' },
            { key: 'leaderboard', label: 'Leaderboard', icon: '🏆' },
            { key: 'copy-trading', label: 'Copy Trading', icon: '📋' },
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key as typeof activeTab)}
              className={`flex items-center space-x-2 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                activeTab === tab.key
                  ? 'bg-white dark:bg-gray-700 text-purple-600 dark:text-purple-400 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>
      </div>

      {activeTab === 'social' && <SocialFeedPanel />}
      {activeTab === 'ai' && <AIInsightsPanel insights={aiInsights} pools={pools} positions={positions} />}
      {activeTab === 'leaderboard' && <LeaderboardPanel traders={topTraders} />}
      {activeTab === 'copy-trading' && <CopyTradingPanel strategies={strategies} />}
    </div>
  );
}

function SocialFeedPanel() {
  const [posts, setPosts] = useState([
    {
      id: '1',
      user: { name: 'DeFi_Wizard', avatar: '🧙‍♂️', verified: true },
      content: 'Just hit 25% APY on my SOL/USDC DLMM position! 🚀 The key is staying within the optimal range and rebalancing every 4 hours.',
      timestamp: new Date(Date.now() - 2 * 60 * 60 * 1000),
      likes: 23,
      comments: 5,
      trades: { pair: 'SOL/USDC', pnl: '+$1,245', performance: '+25.3%' }
    },
    {
      id: '2',
      user: { name: 'YieldHunter', avatar: '🎯', verified: true },
      content: 'Market looking bullish on RAY. Added more liquidity to RAY/SOL pool. My strategy is to increase exposure during dips.',
      timestamp: new Date(Date.now() - 4 * 60 * 60 * 1000),
      likes: 17,
      comments: 8,
      trades: { pair: 'RAY/SOL', pnl: '+$892', performance: '+12.7%' }
    },
    {
      id: '3',
      user: { name: 'ArbitrageKing', avatar: '👑', verified: true },
      content: 'Automated 47 arbitrage trades today across 3 different DEXs. Flash loans + DLMM = profit machine 💰',
      timestamp: new Date(Date.now() - 6 * 60 * 60 * 1000),
      likes: 41,
      comments: 12,
      trades: { pair: 'Multiple', pnl: '+$3,567', performance: '+8.9%' }
    }
  ]);

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <div className="flex items-center space-x-4 mb-4">
          <div className="w-12 h-12 bg-purple-600 rounded-full flex items-center justify-center text-white text-xl">
            👤
          </div>
          <div className="flex-1">
            <textarea
              placeholder="Share your latest trade, insights, or ask questions..."
              className="w-full bg-gray-50 dark:bg-gray-700 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-3 resize-none"
              rows={3}
            />
          </div>
        </div>
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 text-sm text-gray-600 dark:text-gray-400">
            <button className="flex items-center space-x-2 hover:text-purple-600 dark:hover:text-purple-400">
              <span>📊</span>
              <span>Add Trade</span>
            </button>
            <button className="flex items-center space-x-2 hover:text-purple-600 dark:hover:text-purple-400">
              <span>📸</span>
              <span>Screenshot</span>
            </button>
            <button className="flex items-center space-x-2 hover:text-purple-600 dark:hover:text-purple-400">
              <span>🏷️</span>
              <span>Tag Strategy</span>
            </button>
          </div>
          <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
            Post
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {posts.map((post) => (
          <div key={post.id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-start space-x-4">
              <div className="text-2xl">{post.user.avatar}</div>
              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-2">
                  <span className="font-semibold">{post.user.name}</span>
                  {post.user.verified && <span className="text-blue-500">✓</span>}
                  <span className="text-gray-500 dark:text-gray-400 text-sm">
                    {post.timestamp.toLocaleTimeString()}
                  </span>
                </div>
                <p className="text-gray-900 dark:text-gray-100 mb-4">{post.content}</p>
                
                {post.trades && (
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4 mb-4">
                    <div className="flex items-center justify-between text-sm">
                      <div>
                        <span className="text-gray-600 dark:text-gray-400">Trading Pair:</span>
                        <span className="font-semibold ml-2">{post.trades.pair}</span>
                      </div>
                      <div>
                        <span className="text-gray-600 dark:text-gray-400">P&L:</span>
                        <span className="font-semibold text-green-600 dark:text-green-400 ml-2">{post.trades.pnl}</span>
                      </div>
                      <div>
                        <span className="text-gray-600 dark:text-gray-400">Performance:</span>
                        <span className="font-semibold text-green-600 dark:text-green-400 ml-2">{post.trades.performance}</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
                  <button className="flex items-center space-x-2 hover:text-red-500">
                    <span>❤️</span>
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center space-x-2 hover:text-blue-500">
                    <span>💬</span>
                    <span>{post.comments}</span>
                  </button>
                  <button className="flex items-center space-x-2 hover:text-green-500">
                    <span>🔄</span>
                    <span>Share</span>
                  </button>
                  <button className="flex items-center space-x-2 hover:text-purple-500">
                    <span>📋</span>
                    <span>Copy Trade</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function AIInsightsPanel({
  insights,
  pools,
  positions
}: {
  insights: AIInsight[];
  pools: PoolInfo[];
  positions: any[];
}) {
  const [selectedInsight, setSelectedInsight] = useState<AIInsight | null>(null);

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400';
      case 'medium': return 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400';
      default: return 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'rebalance': return '⚖️';
      case 'opportunity': return '💎';
      case 'risk': return '⚠️';
      default: return '📊';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-purple-600 to-blue-600 rounded-lg p-6 text-white">
        <div className="flex items-center space-x-3 mb-4">
          <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center text-2xl">
            🤖
          </div>
          <div>
            <h3 className="text-xl font-semibold">AI Trading Assistant</h3>
            <p className="text-purple-100">Powered by advanced ML algorithms and real-time market data</p>
          </div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
          <div>
            <div className="text-2xl font-bold">24/7</div>
            <div className="text-sm text-purple-100">Market Analysis</div>
          </div>
          <div>
            <div className="text-2xl font-bold">87%</div>
            <div className="text-sm text-purple-100">Accuracy Rate</div>
          </div>
          <div>
            <div className="text-2xl font-bold">{insights.length}</div>
            <div className="text-sm text-purple-100">Active Insights</div>
          </div>
          <div>
            <div className="text-2xl font-bold">$2.1M</div>
            <div className="text-sm text-purple-100">Protected Value</div>
          </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        {insights.map((insight) => (
          <div
            key={insight.id}
            className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 cursor-pointer hover:shadow-lg transition-shadow"
            onClick={() => setSelectedInsight(insight)}
          >
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="text-2xl">{getTypeIcon(insight.type)}</div>
                <div>
                  <span className={`px-2 py-1 text-xs font-medium rounded ${getPriorityColor(insight.priority)}`}>
                    {insight.priority.toUpperCase()}
                  </span>
                </div>
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400">
                {insight.confidence}% confident
              </div>
            </div>

            <h4 className="font-semibold mb-2">{insight.title}</h4>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{insight.description}</p>

            <div className="flex items-center justify-between">
              <div className="text-xs text-gray-500 dark:text-gray-400">
                {insight.timestamp.toLocaleString()}
              </div>
              {insight.action && (
                <button className="text-sm bg-purple-600 hover:bg-purple-700 text-white font-medium py-1 px-3 rounded transition-colors">
                  {insight.action}
                </button>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Portfolio Health Score */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold mb-4">Portfolio Health Score</h3>
        <div className="flex items-center space-x-4">
          <div className="relative w-32 h-32">
            <svg className="w-32 h-32 transform -rotate-90" viewBox="0 0 36 36">
              <path
                className="text-gray-300 dark:text-gray-600"
                stroke="currentColor"
                strokeWidth="3"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
              <path
                className="text-green-500"
                stroke="currentColor"
                strokeWidth="3"
                strokeDasharray="78.5, 100"
                fill="none"
                d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-2xl font-bold">78.5</span>
            </div>
          </div>
          <div className="flex-1">
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Diversification</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '82%' }}></div>
                  </div>
                  <span className="text-sm font-medium">82%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Risk Management</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '75%' }}></div>
                  </div>
                  <span className="text-sm font-medium">75%</span>
                </div>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-gray-600 dark:text-gray-400">Efficiency</span>
                <div className="flex items-center space-x-2">
                  <div className="w-20 bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                    <div className="bg-green-500 h-2 rounded-full" style={{ width: '89%' }}></div>
                  </div>
                  <span className="text-sm font-medium">89%</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function LeaderboardPanel({ traders }: { traders: TraderProfile[] }) {
  const [timeframe, setTimeframe] = useState<'24h' | '7d' | '30d' | 'all'>('7d');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold">Top Traders</h3>
        <div className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
          {[
            { key: '24h', label: '24H' },
            { key: '7d', label: '7D' },
            { key: '30d', label: '30D' },
            { key: 'all', label: 'ALL' },
          ].map((period) => (
            <button
              key={period.key}
              onClick={() => setTimeframe(period.key as typeof timeframe)}
              className={`px-3 py-1 text-sm font-medium rounded transition-colors ${
                timeframe === period.key
                  ? 'bg-white dark:bg-gray-700 text-purple-600 dark:text-purple-400 shadow-sm'
                  : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
              }`}
            >
              {period.label}
            </button>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        {traders.map((trader, index) => (
          <div key={trader.id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white font-bold ${
                  index === 0 ? 'bg-yellow-500' : index === 1 ? 'bg-gray-400' : index === 2 ? 'bg-orange-400' : 'bg-gray-300'
                }`}>
                  {index + 1}
                </div>
                <div className="text-2xl">{trader.avatar}</div>
              </div>

              <div className="flex-1">
                <div className="flex items-center space-x-2 mb-1">
                  <span className="font-semibold text-lg">{trader.name}</span>
                  {trader.verified && <span className="text-blue-500">✓</span>}
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm">
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Total P&L:</span>
                    <div className="font-semibold text-green-600 dark:text-green-400">
                      ${trader.totalPnl.toLocaleString()}
                    </div>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Win Rate:</span>
                    <div className="font-semibold">{trader.winRate}%</div>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Avg Return:</span>
                    <div className="font-semibold text-green-600 dark:text-green-400">{trader.avgReturn}%</div>
                  </div>
                  <div>
                    <span className="text-gray-600 dark:text-gray-400">Followers:</span>
                    <div className="font-semibold">{trader.followers.toLocaleString()}</div>
                  </div>
                </div>
              </div>

              <div className="flex space-x-2">
                <button className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                  Follow
                </button>
                <button className="border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 font-medium py-2 px-4 rounded-lg transition-colors">
                  Copy
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function CopyTradingPanel({ strategies }: { strategies: Strategy[] }) {
  const [activeStrategies, setActiveStrategies] = useState<string[]>([]);

  const toggleStrategy = (strategyId: string) => {
    setActiveStrategies(prev =>
      prev.includes(strategyId)
        ? prev.filter(id => id !== strategyId)
        : [...prev, strategyId]
    );
  };

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'low': return 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400';
      case 'medium': return 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400';
      default: return 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400';
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <svg className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <div>
            <h3 className="text-sm font-medium text-blue-800 dark:text-blue-200">Copy Trading</h3>
            <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
              Automatically copy trades from top-performing strategies. You maintain full control and can stop anytime.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {strategies.map((strategy) => (
          <div key={strategy.id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center space-x-3">
                  <div className="text-2xl">{strategy.creator.avatar}</div>
                  <div>
                    <h4 className="font-semibold">{strategy.name}</h4>
                    <div className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400">
                      <span>by {strategy.creator.name}</span>
                      {strategy.creator.verified && <span className="text-blue-500">✓</span>}
                    </div>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <span className={`px-2 py-1 text-xs font-medium rounded ${getRiskColor(strategy.riskLevel)}`}>
                    {strategy.riskLevel.toUpperCase()} RISK
                  </span>
                </div>
              </div>

              <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">{strategy.description}</p>

              <div className="grid grid-cols-2 gap-4 mb-4 text-sm">
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Performance:</span>
                  <div className="font-semibold text-green-600 dark:text-green-400">+{strategy.performance}%</div>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Followers:</span>
                  <div className="font-semibold">{strategy.followers}</div>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Min Amount:</span>
                  <div className="font-semibold">${strategy.minAmount.toLocaleString()}</div>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Category:</span>
                  <div className="font-semibold capitalize">{strategy.category}</div>
                </div>
              </div>

              <div className="flex space-x-3">
                <button
                  onClick={() => toggleStrategy(strategy.id)}
                  className={`flex-1 font-medium py-2 px-4 rounded-lg transition-colors ${
                    activeStrategies.includes(strategy.id)
                      ? 'bg-red-600 hover:bg-red-700 text-white'
                      : 'bg-purple-600 hover:bg-purple-700 text-white'
                  }`}
                >
                  {activeStrategies.includes(strategy.id) ? 'Stop Copying' : 'Start Copying'}
                </button>
                <button className="border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 font-medium py-2 px-4 rounded-lg transition-colors">
                  Details
                </button>
              </div>
            </div>

            {activeStrategies.includes(strategy.id) && (
              <div className="bg-green-50 dark:bg-green-900/20 border-t border-green-200 dark:border-green-800 p-4">
                <div className="flex items-center space-x-2 text-sm text-green-800 dark:text-green-300">
                  <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
                  <span className="font-medium">Active - Copying all trades</span>
                </div>
                <p className="text-xs text-green-600 dark:text-green-400 mt-1">
                  Next trade will be executed automatically when strategy creator makes a move
                </p>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Active Copy Trades Summary */}
      {activeStrategies.length > 0 && (
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold mb-4">Active Copy Trades</h3>
          <div className="space-y-3">
            {activeStrategies.map((strategyId) => {
              const strategy = strategies.find(s => s.id === strategyId);
              if (!strategy) return null;
              
              return (
                <div key={strategyId} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className="w-2 h-2 bg-green-600 rounded-full animate-pulse"></div>
                    <span className="font-medium">{strategy.name}</span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-gray-600 dark:text-gray-400">Allocated: $5,000</span>
                    <span className="text-green-600 dark:text-green-400 font-medium">+$234 (4.7%)</span>
                    <button
                      onClick={() => toggleStrategy(strategyId)}
                      className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 font-medium"
                    >
                      Stop
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}