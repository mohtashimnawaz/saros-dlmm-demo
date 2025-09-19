'use client';

import { useWallet } from '@solana/wallet-adapter-react';
import { useState } from 'react';
import LPPositionManager from './LPPositionManager';
import AnalyticsDashboard from './AnalyticsDashboard';
import RebalancingTools from './RebalancingTools';
import AdvancedTradingFeatures from './AdvancedTradingFeatures';
import SocialAIFeatures from './SocialAIFeatures';

interface DashboardProps {}

export default function Dashboard({}: DashboardProps) {
  const { connected, publicKey } = useWallet();
  const [activeTab, setActiveTab] = useState<'positions' | 'analytics' | 'rebalance' | 'trading' | 'social'>('positions');

  if (!connected) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="bg-gradient-to-br from-purple-50 to-blue-50 dark:from-purple-900/20 dark:to-blue-900/20 rounded-2xl p-8 max-w-md">
          <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-purple-500 to-blue-600 rounded-full flex items-center justify-center">
            <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
            </svg>
          </div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
            Connect Your Wallet
          </h2>
          <p className="text-gray-600 dark:text-gray-300 mb-6">
            Connect your Solana wallet to view and manage your DLMM positions, analyze portfolio performance, and access rebalancing tools.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-6 py-8">
      {/* Tab Navigation */}
      <div className="mb-8">
        <div className="border-b border-gray-200 dark:border-gray-700">
          <nav className="-mb-px flex space-x-8">
            {[
              { key: 'positions', label: 'LP Positions', icon: '💰' },
              { key: 'analytics', label: 'Analytics', icon: '📊' },
              { key: 'rebalance', label: 'Rebalancing', icon: '⚖️' },
              { key: 'trading', label: 'Advanced Trading', icon: '🚀' },
              { key: 'social', label: 'Social & AI', icon: '🤝' },
            ].map((tab) => (
              <button
                key={tab.key}
                onClick={() => setActiveTab(tab.key as typeof activeTab)}
                className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm transition-colors ${
                  activeTab === tab.key
                    ? 'border-purple-500 text-purple-600 dark:text-purple-400'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300 dark:text-gray-400 dark:hover:text-gray-200'
                }`}
              >
                <span>{tab.icon}</span>
                <span>{tab.label}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        {activeTab === 'positions' && <LPPositionManager />}
        {activeTab === 'analytics' && <AnalyticsDashboard />}
        {activeTab === 'rebalance' && <RebalancingTools />}
        {activeTab === 'trading' && <AdvancedTradingFeatures />}
        {activeTab === 'social' && <SocialAIFeatures />}
      </div>
    </div>
  );
}