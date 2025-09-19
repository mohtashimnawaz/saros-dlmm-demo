'use client';

import { useWallet } from '@solana/wallet-adapter-react';
import { useState } from 'react';

interface DashboardProps {}

export default function Dashboard({}: DashboardProps) {
  const { connected, publicKey } = useWallet();
  const [activeTab, setActiveTab] = useState<'positions' | 'analytics' | 'rebalance'>('positions');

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
        {activeTab === 'positions' && <PositionsTab />}
        {activeTab === 'analytics' && <AnalyticsTab />}
        {activeTab === 'rebalance' && <RebalancingTab />}
      </div>
    </div>
  );
}

function PositionsTab() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Your LP Positions</h2>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Placeholder for positions */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">SOL/USDC</h3>
            <span className="px-2 py-1 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 text-xs font-medium rounded">
              Active
            </span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Total Value:</span>
              <span className="font-medium">$1,234.56</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">Fees Earned:</span>
              <span className="text-green-600 dark:text-green-400 font-medium">$12.34</span>
            </div>
            <div className="flex justify-between">
              <span className="text-gray-600 dark:text-gray-400">APR:</span>
              <span className="font-medium">15.2%</span>
            </div>
          </div>
          <button className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
            Manage Position
          </button>
        </div>

        {/* Add Position Card */}
        <div className="bg-gray-50 dark:bg-gray-800/50 border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-lg p-6 flex flex-col items-center justify-center text-center hover:border-purple-400 hover:bg-purple-50/50 dark:hover:bg-purple-900/10 transition-colors cursor-pointer">
          <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/20 rounded-full flex items-center justify-center mb-3">
            <svg className="w-6 h-6 text-purple-600 dark:text-purple-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
          </div>
          <h3 className="font-medium mb-1">Create New Position</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400">Add liquidity to a DLMM pool</p>
        </div>
      </div>
    </div>
  );
}

function AnalyticsTab() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Portfolio Analytics</h2>
      <div className="grid gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Total Portfolio Value', value: '$1,234.56', change: '+5.2%', positive: true },
          { label: 'Total Fees Earned', value: '$123.45', change: '+12.1%', positive: true },
          { label: 'Active Positions', value: '3', change: '+1', positive: true },
          { label: 'Average APR', value: '18.5%', change: '+2.3%', positive: true },
        ].map((stat, index) => (
          <div key={index} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-2">{stat.label}</h3>
            <div className="flex items-center justify-between">
              <span className="text-2xl font-bold">{stat.value}</span>
              <span className={`text-sm font-medium ${stat.positive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
                {stat.change}
              </span>
            </div>
          </div>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Performance Chart Placeholder */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold mb-4">Performance Over Time</h3>
          <div className="h-64 bg-gray-100 dark:bg-gray-700 rounded-lg flex items-center justify-center">
            <span className="text-gray-500 dark:text-gray-400">Chart will be implemented with real data</span>
          </div>
        </div>

        {/* Position Breakdown */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold mb-4">Position Breakdown</h3>
          <div className="space-y-4">
            {[
              { pair: 'SOL/USDC', percentage: 45, value: '$555.55' },
              { pair: 'USDT/USDC', percentage: 35, value: '$432.10' },
              { pair: 'RAY/SOL', percentage: 20, value: '$246.91' },
            ].map((position, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                  <span className="font-medium">{position.pair}</span>
                </div>
                <div className="text-right">
                  <div className="font-medium">{position.value}</div>
                  <div className="text-sm text-gray-600 dark:text-gray-400">{position.percentage}%</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

function RebalancingTab() {
  return (
    <div>
      <h2 className="text-2xl font-bold mb-6">Rebalancing Tools</h2>
      
      {/* Rebalancing Strategies */}
      <div className="grid gap-6 mb-8 lg:grid-cols-2">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold mb-4">Auto-Rebalancing</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Set up automatic rebalancing based on price movements or time intervals.
          </p>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <span>Price deviation trigger</span>
              <select className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded px-3 py-1">
                <option>5%</option>
                <option>10%</option>
                <option>15%</option>
              </select>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <span>Time interval</span>
              <select className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded px-3 py-1">
                <option>Daily</option>
                <option>Weekly</option>
                <option>Monthly</option>
              </select>
            </div>
          </div>
          <button className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
            Enable Auto-Rebalancing
          </button>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold mb-4">Manual Rebalancing</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            Manually adjust your position ranges and liquidity distribution.
          </p>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-1">Position to Rebalance</label>
              <select className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded px-3 py-2">
                <option>SOL/USDC Pool</option>
                <option>USDT/USDC Pool</option>
                <option>RAY/SOL Pool</option>
              </select>
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-sm font-medium mb-1">Min Price</label>
                <input type="number" className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded px-3 py-2" placeholder="0.00" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Max Price</label>
                <input type="number" className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded px-3 py-2" placeholder="0.00" />
              </div>
            </div>
          </div>
          <button className="w-full mt-4 bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
            Preview Rebalancing
          </button>
        </div>
      </div>

      {/* Rebalancing History */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold mb-4">Rebalancing History</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-gray-200 dark:border-gray-700">
                <th className="text-left py-2">Date</th>
                <th className="text-left py-2">Pool</th>
                <th className="text-left py-2">Action</th>
                <th className="text-left py-2">Gas Cost</th>
                <th className="text-left py-2">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              <tr>
                <td className="py-3">2024-03-15 14:30</td>
                <td className="py-3">SOL/USDC</td>
                <td className="py-3">Range Adjustment</td>
                <td className="py-3">0.001 SOL</td>
                <td className="py-3">
                  <span className="px-2 py-1 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 text-xs rounded">
                    Completed
                  </span>
                </td>
              </tr>
              <tr>
                <td className="py-3">2024-03-14 09:15</td>
                <td className="py-3">USDT/USDC</td>
                <td className="py-3">Auto Rebalance</td>
                <td className="py-3">0.0008 SOL</td>
                <td className="py-3">
                  <span className="px-2 py-1 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 text-xs rounded">
                    Completed
                  </span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}