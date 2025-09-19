'use client';

import { useState, useEffect } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';
import LPPositionManager from './LPPositionManager';
import AnalyticsDashboard from './AnalyticsDashboard';
import RebalancingTools from './RebalancingTools';
import AdvancedTradingFeatures from './AdvancedTradingFeatures';
import SocialAIFeatures from './SocialAIFeatures';

interface MobileDashboardProps {}

export default function MobileDashboard({}: MobileDashboardProps) {
  const { connected, publicKey } = useWallet();
  const [activeTab, setActiveTab] = useState<'positions' | 'analytics' | 'rebalance' | 'trading' | 'social'>('positions');
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  // Close menu when tab changes
  useEffect(() => {
    setShowMobileMenu(false);
  }, [activeTab]);

  const tabs = [
    { key: 'positions' as const, label: 'Positions', icon: '💰', shortLabel: 'LP' },
    { key: 'analytics' as const, label: 'Analytics', icon: '📊', shortLabel: 'Chart' },
    { key: 'rebalance' as const, label: 'Rebalancing', icon: '⚖️', shortLabel: 'Balance' },
    { key: 'trading' as const, label: 'Trading', icon: '🚀', shortLabel: 'Trade' },
    { key: 'social' as const, label: 'Social & AI', icon: '🤝', shortLabel: 'Social' },
  ];

  if (!connected) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
        {/* Mobile Header */}
        <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3">
          <div className="flex items-center justify-between">
            <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              Saros DLMM
            </h1>
          </div>
        </div>

        {/* Connect Wallet Screen */}
        <div className="flex-1 flex flex-col items-center justify-center p-6">
          <div className="text-center max-w-sm">
            <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-purple-500 to-blue-600 rounded-full flex items-center justify-center">
              <svg className="w-10 h-10 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
              </svg>
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
              Connect Wallet
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-8">
              Connect your Solana wallet to access DLMM trading, analytics, and social features.
            </p>
            <div className="scale-110">
              <WalletMultiButton className="!bg-purple-600 hover:!bg-purple-700 !rounded-xl !font-medium !py-3 !px-6 !text-base" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 flex flex-col">
      {/* Mobile Header */}
      <div className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 px-4 py-3 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <h1 className="text-xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Saros DLMM
          </h1>
          
          <div className="flex items-center space-x-3">
            {/* Notifications */}
            <button className="relative p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 17h5l-3.405-3.405A2.032 2.032 0 0118 9a6 6 0 00-12 0c0 1.092-.365 2.092-1.005 2.905L2 17h5m8 0v1a3 3 0 01-6 0v-1m6 0H9" />
              </svg>
              <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
            </button>

            {/* Menu Toggle */}
            <button
              onClick={() => setShowMobileMenu(!showMobileMenu)}
              className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                {showMobileMenu ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        {showMobileMenu && (
          <div className="absolute top-full left-0 right-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 z-40">
            <div className="p-4">
              <div className="mb-4">
                <div className="text-sm text-gray-600 dark:text-gray-400 mb-2">Wallet</div>
                <div className="text-sm font-mono bg-gray-100 dark:bg-gray-700 p-2 rounded">
                  {publicKey?.toString().slice(0, 8)}...{publicKey?.toString().slice(-8)}
                </div>
              </div>
              <div className="scale-90 origin-left">
                <WalletMultiButton className="!w-full" />
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Content Area */}
      <div className="flex-1 overflow-hidden">
        <div className="h-full px-4 py-4">
          {activeTab === 'positions' && <LPPositionManager />}
          {activeTab === 'analytics' && <AnalyticsDashboard />}
          {activeTab === 'rebalance' && <RebalancingTools />}
          {activeTab === 'trading' && <AdvancedTradingFeatures />}
          {activeTab === 'social' && <SocialAIFeatures />}
        </div>
      </div>

      {/* Bottom Navigation */}
      <div className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 px-4 py-2">
        <div className="flex items-center justify-around">
          {tabs.map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveTab(tab.key)}
              className={`flex flex-col items-center space-y-1 p-2 rounded-lg transition-colors ${
                activeTab === tab.key
                  ? 'text-purple-600 dark:text-purple-400 bg-purple-50 dark:bg-purple-900/20'
                  : 'text-gray-600 dark:text-gray-400'
              }`}
            >
              <span className="text-lg">{tab.icon}</span>
              <span className="text-xs font-medium">{tab.shortLabel}</span>
              {activeTab === tab.key && (
                <div className="w-1 h-1 bg-purple-600 dark:bg-purple-400 rounded-full"></div>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Action Button (FAB) */}
      <button className="fixed bottom-20 right-6 w-14 h-14 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full shadow-lg flex items-center justify-center z-10">
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
        </svg>
      </button>
    </div>
  );
}