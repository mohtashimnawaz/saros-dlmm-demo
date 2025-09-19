'use client';

import { useState, useEffect } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { useDLMMPositions } from '../hooks/useDLMM';

interface PortfolioMetrics {
  totalValue: number;
  totalFeesEarned: number;
  averageAPR: number;
  totalPositions: number;
  performanceToday: number;
  performanceWeek: number;
  performanceMonth: number;
  topPerformer: string;
}

interface PerformanceData {
  date: string;
  value: number;
  fees: number;
}

export default function AnalyticsDashboard() {
  const { connected } = useWallet();
  const { positions, loading } = useDLMMPositions();
  const [portfolioMetrics, setPortfolioMetrics] = useState<PortfolioMetrics | null>(null);
  const [performanceData, setPerformanceData] = useState<PerformanceData[]>([]);
  const [timeRange, setTimeRange] = useState<'7d' | '30d' | '90d' | '1y'>('30d');

  useEffect(() => {
    if (positions.length > 0) {
      calculateMetrics();
      generatePerformanceData();
    }
  }, [positions, timeRange]);

  const calculateMetrics = () => {
    const totalValue = positions.reduce((sum, pos) => sum + pos.positionUsdValue, 0);
    const totalFeesEarned = positions.reduce((sum, pos) => sum + pos.feesEarned, 0);
    const averageAPR = positions.reduce((sum, pos) => sum + pos.apr, 0) / positions.length;
    
    // Mock performance data
    const metrics: PortfolioMetrics = {
      totalValue,
      totalFeesEarned,
      averageAPR,
      totalPositions: positions.length,
      performanceToday: 2.3,
      performanceWeek: 8.7,
      performanceMonth: 15.2,
      topPerformer: 'SOL/USDC'
    };

    setPortfolioMetrics(metrics);
  };

  const generatePerformanceData = () => {
    // Mock historical performance data
    const days = timeRange === '7d' ? 7 : timeRange === '30d' ? 30 : timeRange === '90d' ? 90 : 365;
    const data: PerformanceData[] = [];
    
    for (let i = days; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      data.push({
        date: date.toISOString().split('T')[0],
        value: 1000 + (Math.random() * 500) + (days - i) * 2,
        fees: Math.random() * 10
      });
    }
    
    setPerformanceData(data);
  };

  if (!connected) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Connect Your Wallet</h3>
        <p className="text-gray-600 dark:text-gray-400">
          Connect your wallet to view portfolio analytics and performance metrics
        </p>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
        <span className="ml-3 text-gray-600 dark:text-gray-400">Loading analytics...</span>
      </div>
    );
  }

  if (!portfolioMetrics || positions.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 12l3-3 3 3 4-4M8 21l4-4 4 4M3 4h18M4 4h16v12a1 1 0 01-1 1H5a1 1 0 01-1-1V4z" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No Data Available</h3>
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Create some LP positions to view analytics and performance metrics
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Portfolio Analytics</h2>
        <div className="flex items-center space-x-2">
          <select
            value={timeRange}
            onChange={(e) => setTimeRange(e.target.value as typeof timeRange)}
            className="bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2 text-sm"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
            <option value="1y">Last year</option>
          </select>
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid gap-6 mb-8 md:grid-cols-2 lg:grid-cols-4">
        <MetricCard
          title="Total Portfolio Value"
          value={`$${portfolioMetrics.totalValue.toLocaleString()}`}
          change={`+${portfolioMetrics.performanceToday}%`}
          positive={portfolioMetrics.performanceToday > 0}
          icon="💰"
        />
        <MetricCard
          title="Total Fees Earned"
          value={`$${portfolioMetrics.totalFeesEarned.toFixed(2)}`}
          change={`+${portfolioMetrics.performanceWeek}%`}
          positive={portfolioMetrics.performanceWeek > 0}
          icon="💎"
        />
        <MetricCard
          title="Active Positions"
          value={portfolioMetrics.totalPositions.toString()}
          change={`+1`}
          positive={true}
          icon="📊"
        />
        <MetricCard
          title="Average APR"
          value={`${portfolioMetrics.averageAPR.toFixed(1)}%`}
          change={`+${portfolioMetrics.performanceMonth}%`}
          positive={portfolioMetrics.performanceMonth > 0}
          icon="🚀"
        />
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Performance Chart */}
        <div className="lg:col-span-2">
          <PerformanceChart data={performanceData} timeRange={timeRange} />
        </div>

        {/* Position Breakdown */}
        <div>
          <PositionBreakdown positions={positions} />
        </div>
      </div>

      {/* Detailed Analytics */}
      <div className="grid gap-8 lg:grid-cols-2">
        <FeesEarnedChart positions={positions} />
        <APRComparisonChart positions={positions} />
      </div>

      {/* Performance Summary */}
      <PerformanceSummary metrics={portfolioMetrics} />
    </div>
  );
}

function MetricCard({ title, value, change, positive, icon }: {
  title: string;
  value: string;
  change: string;
  positive: boolean;
  icon: string;
}) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-2">
        <span className="text-2xl">{icon}</span>
        <span className={`text-sm font-medium ${positive ? 'text-green-600 dark:text-green-400' : 'text-red-600 dark:text-red-400'}`}>
          {change}
        </span>
      </div>
      <h3 className="text-sm font-medium text-gray-600 dark:text-gray-400 mb-1">{title}</h3>
      <div className="text-2xl font-bold text-gray-900 dark:text-white">{value}</div>
    </div>
  );
}

function PerformanceChart({ data, timeRange }: { data: PerformanceData[], timeRange: string }) {
  const maxValue = Math.max(...data.map(d => d.value));
  const minValue = Math.min(...data.map(d => d.value));
  const range = maxValue - minValue;

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold mb-4">Portfolio Performance ({timeRange})</h3>
      <div className="h-64 relative">
        {/* Simple SVG chart */}
        <svg className="w-full h-full" viewBox="0 0 800 200">
          <defs>
            <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8B5CF6" stopOpacity="0.3"/>
              <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0"/>
            </linearGradient>
          </defs>
          
          {/* Chart line */}
          <polyline
            points={data.map((d, i) => {
              const x = (i / (data.length - 1)) * 800;
              const y = 200 - ((d.value - minValue) / range) * 180;
              return `${x},${y}`;
            }).join(' ')}
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="2"
          />
          
          {/* Fill area */}
          <polygon
            points={`0,200 ${data.map((d, i) => {
              const x = (i / (data.length - 1)) * 800;
              const y = 200 - ((d.value - minValue) / range) * 180;
              return `${x},${y}`;
            }).join(' ')} 800,200`}
            fill="url(#gradient)"
          />
        </svg>
        
        {/* Y-axis labels */}
        <div className="absolute left-0 top-0 h-full flex flex-col justify-between text-xs text-gray-500 dark:text-gray-400">
          <span>${maxValue.toFixed(0)}</span>
          <span>${((maxValue + minValue) / 2).toFixed(0)}</span>
          <span>${minValue.toFixed(0)}</span>
        </div>
      </div>
    </div>
  );
}

function PositionBreakdown({ positions }: { positions: any[] }) {
  const getTokenSymbol = (tokenAddress: string) => {
    const tokenMap: { [key: string]: string } = {
      'So11111111111111111111111111111111111111112': 'SOL',
      'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v': 'USDC',
      'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB': 'USDT',
      '4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R': 'RAY',
    };
    return tokenMap[tokenAddress] || tokenAddress.slice(0, 4);
  };

  const totalValue = positions.reduce((sum, pos) => sum + pos.positionUsdValue, 0);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold mb-4">Position Breakdown</h3>
      <div className="space-y-4">
        {positions.map((position, index) => {
          const tokenXSymbol = getTokenSymbol(position.tokenX.toString());
          const tokenYSymbol = getTokenSymbol(position.tokenY.toString());
          const percentage = ((position.positionUsdValue / totalValue) * 100).toFixed(1);
          
          return (
            <div key={index} className="flex items-center justify-between">
              <div className="flex items-center space-x-3">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span className="font-medium">{tokenXSymbol}/{tokenYSymbol}</span>
              </div>
              <div className="text-right">
                <div className="font-medium">${position.positionUsdValue.toLocaleString()}</div>
                <div className="text-sm text-gray-600 dark:text-gray-400">{percentage}%</div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function FeesEarnedChart({ positions }: { positions: any[] }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold mb-4">Fees Earned by Position</h3>
      <div className="space-y-3">
        {positions.map((position, index) => {
          const getTokenSymbol = (tokenAddress: string) => {
            const tokenMap: { [key: string]: string } = {
              'So11111111111111111111111111111111111111112': 'SOL',
              'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v': 'USDC',
              'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB': 'USDT',
              '4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R': 'RAY',
            };
            return tokenMap[tokenAddress] || tokenAddress.slice(0, 4);
          };
          
          const tokenXSymbol = getTokenSymbol(position.tokenX.toString());
          const tokenYSymbol = getTokenSymbol(position.tokenY.toString());
          const maxFees = Math.max(...positions.map(p => p.feesEarned));
          const barWidth = (position.feesEarned / maxFees) * 100;
          
          return (
            <div key={index}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium">{tokenXSymbol}/{tokenYSymbol}</span>
                <span className="text-sm text-green-600 dark:text-green-400 font-medium">
                  ${position.feesEarned.toFixed(2)}
                </span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-green-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${barWidth}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function APRComparisonChart({ positions }: { positions: any[] }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold mb-4">APR Comparison</h3>
      <div className="space-y-3">
        {positions.map((position, index) => {
          const getTokenSymbol = (tokenAddress: string) => {
            const tokenMap: { [key: string]: string } = {
              'So11111111111111111111111111111111111111112': 'SOL',
              'EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v': 'USDC',
              'Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB': 'USDT',
              '4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R': 'RAY',
            };
            return tokenMap[tokenAddress] || tokenAddress.slice(0, 4);
          };
          
          const tokenXSymbol = getTokenSymbol(position.tokenX.toString());
          const tokenYSymbol = getTokenSymbol(position.tokenY.toString());
          const maxAPR = Math.max(...positions.map(p => p.apr));
          const barWidth = (position.apr / maxAPR) * 100;
          
          return (
            <div key={index}>
              <div className="flex items-center justify-between mb-1">
                <span className="text-sm font-medium">{tokenXSymbol}/{tokenYSymbol}</span>
                <span className="text-sm font-medium">{position.apr.toFixed(1)}%</span>
              </div>
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-purple-500 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${barWidth}%` }}
                ></div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function PerformanceSummary({ metrics }: { metrics: PortfolioMetrics }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold mb-4">Performance Summary</h3>
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            +{metrics.performanceToday}%
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Today</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            +{metrics.performanceWeek}%
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">This Week</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-green-600 dark:text-green-400">
            +{metrics.performanceMonth}%
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">This Month</div>
        </div>
        <div className="text-center">
          <div className="text-lg font-bold text-purple-600 dark:text-purple-400">
            {metrics.topPerformer}
          </div>
          <div className="text-sm text-gray-600 dark:text-gray-400">Top Performer</div>
        </div>
      </div>
    </div>
  );
}