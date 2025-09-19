'use client';

import { useState, useEffect } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { useDLMMPositions } from '../hooks/useDLMM';

interface RebalanceStrategy {
  id: string;
  name: string;
  description: string;
  enabled: boolean;
  trigger: 'price' | 'time' | 'performance';
  settings: {
    priceDeviation?: number;
    timeInterval?: string;
    performanceThreshold?: number;
  };
}

interface RebalanceHistory {
  id: string;
  date: string;
  pool: string;
  action: string;
  gasCost: string;
  status: 'completed' | 'pending' | 'failed';
  impact: string;
}

export default function RebalancingTools() {
  const { connected } = useWallet();
  const { positions, loading } = useDLMMPositions();
  const [activeTab, setActiveTab] = useState<'auto' | 'manual' | 'history' | 'strategies'>('auto');
  const [strategies, setStrategies] = useState<RebalanceStrategy[]>([
    {
      id: '1',
      name: 'Price Deviation Rebalance',
      description: 'Rebalance when price moves beyond set threshold',
      enabled: false,
      trigger: 'price',
      settings: { priceDeviation: 5 }
    },
    {
      id: '2',
      name: 'Time-Based Rebalance',
      description: 'Rebalance at regular intervals',
      enabled: false,
      trigger: 'time',
      settings: { timeInterval: 'weekly' }
    },
    {
      id: '3',
      name: 'Performance-Based Rebalance',
      description: 'Rebalance when performance drops below threshold',
      enabled: false,
      trigger: 'performance',
      settings: { performanceThreshold: 10 }
    }
  ]);

  const [rebalanceHistory] = useState<RebalanceHistory[]>([
    {
      id: '1',
      date: '2024-03-15 14:30',
      pool: 'SOL/USDC',
      action: 'Range Adjustment',
      gasCost: '0.001 SOL',
      status: 'completed',
      impact: '+2.3% APR'
    },
    {
      id: '2',
      date: '2024-03-14 09:15',
      pool: 'USDT/USDC',
      action: 'Auto Rebalance',
      gasCost: '0.0008 SOL',
      status: 'completed',
      impact: '+1.8% APR'
    },
    {
      id: '3',
      date: '2024-03-13 16:45',
      pool: 'RAY/SOL',
      action: 'Manual Rebalance',
      gasCost: '0.0012 SOL',
      status: 'completed',
      impact: '+3.1% APR'
    }
  ]);

  if (!connected) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Connect Your Wallet</h3>
        <p className="text-gray-600 dark:text-gray-400">
          Connect your wallet to access rebalancing tools and automation features
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Rebalancing Tools</h2>
        <div className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
          {[
            { key: 'auto', label: 'Auto', icon: '🤖' },
            { key: 'manual', label: 'Manual', icon: '⚖️' },
            { key: 'strategies', label: 'Strategies', icon: '🎯' },
            { key: 'history', label: 'History', icon: '📜' },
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

      {activeTab === 'auto' && (
        <AutoRebalancingPanel strategies={strategies} setStrategies={setStrategies} />
      )}

      {activeTab === 'manual' && (
        <ManualRebalancingPanel positions={positions} loading={loading} />
      )}

      {activeTab === 'strategies' && (
        <StrategiesPanel strategies={strategies} setStrategies={setStrategies} />
      )}

      {activeTab === 'history' && (
        <HistoryPanel history={rebalanceHistory} />
      )}
    </div>
  );
}

function AutoRebalancingPanel({ strategies, setStrategies }: {
  strategies: RebalanceStrategy[];
  setStrategies: React.Dispatch<React.SetStateAction<RebalanceStrategy[]>>;
}) {
  const toggleStrategy = (id: string) => {
    setStrategies(prev => prev.map(strategy => 
      strategy.id === id ? { ...strategy, enabled: !strategy.enabled } : strategy
    ));
  };

  return (
    <div className="space-y-6">
      <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <div className="flex-shrink-0">
            <svg className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-medium text-blue-800 dark:text-blue-200">Auto-Rebalancing</h3>
            <p className="text-sm text-blue-700 dark:text-blue-300 mt-1">
              Automatically rebalance your positions based on predefined strategies. Enable strategies below to get started.
            </p>
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {strategies.map((strategy) => (
          <div key={strategy.id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <div>
                <h3 className="text-lg font-semibold">{strategy.name}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">{strategy.description}</p>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  checked={strategy.enabled}
                  onChange={() => toggleStrategy(strategy.id)}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 dark:peer-focus:ring-purple-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-purple-600"></div>
              </label>
            </div>

            <div className="space-y-3">
              {strategy.trigger === 'price' && (
                <div>
                  <label className="block text-sm font-medium mb-1">Price Deviation Trigger (%)</label>
                  <input
                    type="number"
                    value={strategy.settings.priceDeviation || 5}
                    onChange={(e) => {
                      const value = parseFloat(e.target.value);
                      setStrategies(prev => prev.map(s => 
                        s.id === strategy.id 
                          ? { ...s, settings: { ...s.settings, priceDeviation: value } }
                          : s
                      ));
                    }}
                    className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2"
                    disabled={!strategy.enabled}
                  />
                </div>
              )}

              {strategy.trigger === 'time' && (
                <div>
                  <label className="block text-sm font-medium mb-1">Rebalance Interval</label>
                  <select
                    value={strategy.settings.timeInterval || 'weekly'}
                    onChange={(e) => {
                      setStrategies(prev => prev.map(s => 
                        s.id === strategy.id 
                          ? { ...s, settings: { ...s.settings, timeInterval: e.target.value } }
                          : s
                      ));
                    }}
                    className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2"
                    disabled={!strategy.enabled}
                  >
                    <option value="daily">Daily</option>
                    <option value="weekly">Weekly</option>
                    <option value="monthly">Monthly</option>
                  </select>
                </div>
              )}

              {strategy.trigger === 'performance' && (
                <div>
                  <label className="block text-sm font-medium mb-1">Performance Threshold (%)</label>
                  <input
                    type="number"
                    value={strategy.settings.performanceThreshold || 10}
                    onChange={(e) => {
                      const value = parseFloat(e.target.value);
                      setStrategies(prev => prev.map(s => 
                        s.id === strategy.id 
                          ? { ...s, settings: { ...s.settings, performanceThreshold: value } }
                          : s
                      ));
                    }}
                    className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2"
                    disabled={!strategy.enabled}
                  />
                </div>
              )}
            </div>

            {strategy.enabled && (
              <div className="mt-4 p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                <div className="flex items-center space-x-2">
                  <svg className="w-4 h-4 text-green-600 dark:text-green-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <span className="text-sm text-green-800 dark:text-green-200 font-medium">Strategy Active</span>
                </div>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

function ManualRebalancingPanel({ positions, loading }: { positions: any[]; loading: boolean }) {
  const [selectedPosition, setSelectedPosition] = useState<any>(null);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [liquidityAmount, setLiquidityAmount] = useState('');

  const getTokenSymbol = (tokenAddress: string) => {
    const tokenMap: { [key: string]: string } = {
      'So11111111111111111111111111111111111111112': 'SOL',
      'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v': 'USDC',
      'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB': 'USDT',
      '4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R': 'RAY',
    };
    return tokenMap[tokenAddress] || tokenAddress.slice(0, 4);
  };

  const handleRebalance = async () => {
    // Mock rebalancing logic
    console.log('Rebalancing position:', {
      position: selectedPosition,
      priceRange: { min: minPrice, max: maxPrice },
      liquidity: liquidityAmount
    });
    
    // Simulate transaction
    alert('Rebalancing transaction submitted! (This is a demo)');
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
        <span className="ml-3 text-gray-600 dark:text-gray-400">Loading positions...</span>
      </div>
    );
  }

  return (
    <div className="grid gap-8 lg:grid-cols-2">
      {/* Position Selection */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold mb-4">Select Position to Rebalance</h3>
        
        {positions.length === 0 ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            No positions available for rebalancing
          </div>
        ) : (
          <div className="space-y-3">
            {positions.map((position, index) => {
              const tokenXSymbol = getTokenSymbol(position.tokenX.toString());
              const tokenYSymbol = getTokenSymbol(position.tokenY.toString());
              
              return (
                <div
                  key={index}
                  onClick={() => setSelectedPosition(position)}
                  className={`p-4 rounded-lg border cursor-pointer transition-colors ${
                    selectedPosition === position
                      ? 'border-purple-500 bg-purple-50 dark:bg-purple-900/20'
                      : 'border-gray-200 dark:border-gray-700 hover:border-gray-300 dark:hover:border-gray-600'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div>
                      <h4 className="font-medium">{tokenXSymbol}/{tokenYSymbol}</h4>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        Value: ${position.positionUsdValue.toLocaleString()} • APR: {position.apr.toFixed(1)}%
                      </p>
                    </div>
                    <div className="text-right">
                      <div className="text-sm text-green-600 dark:text-green-400 font-medium">
                        ${position.feesEarned.toFixed(2)} fees
                      </div>
                      <div className="text-xs text-gray-500">
                        Current Price: ${position.activeBin.price.toFixed(4)}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Rebalance Configuration */}
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold mb-4">Rebalance Configuration</h3>
        
        {!selectedPosition ? (
          <div className="text-center py-8 text-gray-500 dark:text-gray-400">
            Select a position to configure rebalancing
          </div>
        ) : (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium mb-2">Selected Position</label>
              <div className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="font-medium">
                  {getTokenSymbol(selectedPosition.tokenX.toString())}/{getTokenSymbol(selectedPosition.tokenY.toString())}
                </div>
                <div className="text-sm text-gray-600 dark:text-gray-400">
                  Current Range: ${(selectedPosition.activeBin.price * 0.95).toFixed(4)} - ${(selectedPosition.activeBin.price * 1.05).toFixed(4)}
                </div>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium mb-2">New Min Price</label>
                <input
                  type="number"
                  value={minPrice}
                  onChange={(e) => setMinPrice(e.target.value)}
                  className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2"
                  placeholder="0.00"
                />
              </div>
              <div>
                <label className="block text-sm font-medium mb-2">New Max Price</label>
                <input
                  type="number"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2"
                  placeholder="0.00"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-2">Liquidity Adjustment (%)</label>
              <input
                type="number"
                value={liquidityAmount}
                onChange={(e) => setLiquidityAmount(e.target.value)}
                className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2"
                placeholder="0"
              />
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                Positive values add liquidity, negative values remove liquidity
              </p>
            </div>

            {/* Preview */}
            {minPrice && maxPrice && (
              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <h4 className="font-medium text-blue-800 dark:text-blue-200 mb-2">Rebalance Preview</h4>
                <div className="space-y-1 text-sm text-blue-700 dark:text-blue-300">
                  <div>New Price Range: ${minPrice} - ${maxPrice}</div>
                  <div>Estimated Gas Cost: ~0.001 SOL</div>
                  <div>Expected APR Impact: +1.5% (estimated)</div>
                </div>
              </div>
            )}

            <button
              onClick={handleRebalance}
              disabled={!minPrice || !maxPrice}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              Execute Rebalance
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

function StrategiesPanel({ strategies, setStrategies }: {
  strategies: RebalanceStrategy[];
  setStrategies: React.Dispatch<React.SetStateAction<RebalanceStrategy[]>>;
}) {
  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold mb-4">Strategy Templates</h3>
        
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {[
            {
              name: 'Conservative Range',
              description: 'Tight price ranges, frequent rebalancing',
              settings: 'Price deviation: 2%, Time: Daily'
            },
            {
              name: 'Balanced Growth',
              description: 'Moderate ranges, weekly rebalancing',
              settings: 'Price deviation: 5%, Time: Weekly'
            },
            {
              name: 'Aggressive Yield',
              description: 'Wide ranges, performance-based',
              settings: 'Performance threshold: 15%'
            }
          ].map((template, index) => (
            <div key={index} className="p-4 border border-gray-200 dark:border-gray-700 rounded-lg hover:border-purple-400 transition-colors cursor-pointer">
              <h4 className="font-medium mb-2">{template.name}</h4>
              <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{template.description}</p>
              <div className="text-xs text-gray-500 dark:text-gray-500 mb-3">{template.settings}</div>
              <button className="w-full text-sm bg-purple-600 hover:bg-purple-700 text-white py-2 px-3 rounded transition-colors">
                Apply Template
              </button>
            </div>
          ))}
        </div>
      </div>

      <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
        <h3 className="text-lg font-semibold mb-4">Custom Strategy Builder</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-4">
          Create your own rebalancing strategy with custom parameters.
        </p>
        <button className="bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
          Create Custom Strategy
        </button>
      </div>
    </div>
  );
}

function HistoryPanel({ history }: { history: RebalanceHistory[] }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
      <div className="p-6 border-b border-gray-200 dark:border-gray-700">
        <h3 className="text-lg font-semibold">Rebalancing History</h3>
      </div>
      
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50 dark:bg-gray-700">
            <tr>
              <th className="text-left py-3 px-6 font-medium">Date</th>
              <th className="text-left py-3 px-6 font-medium">Pool</th>
              <th className="text-left py-3 px-6 font-medium">Action</th>
              <th className="text-left py-3 px-6 font-medium">Gas Cost</th>
              <th className="text-left py-3 px-6 font-medium">Impact</th>
              <th className="text-left py-3 px-6 font-medium">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {history.map((item) => (
              <tr key={item.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                <td className="py-4 px-6">{item.date}</td>
                <td className="py-4 px-6 font-medium">{item.pool}</td>
                <td className="py-4 px-6">{item.action}</td>
                <td className="py-4 px-6 font-mono text-xs">{item.gasCost}</td>
                <td className="py-4 px-6 text-green-600 dark:text-green-400 font-medium">{item.impact}</td>
                <td className="py-4 px-6">
                  <span className={`px-2 py-1 text-xs font-medium rounded ${
                    item.status === 'completed'
                      ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400'
                      : item.status === 'pending'
                      ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400'
                      : 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400'
                  }`}>
                    {item.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}