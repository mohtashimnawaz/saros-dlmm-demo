'use client';

import { useState, useEffect } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { useDLMMPools, PoolInfo } from '../hooks/useDLMM';
import { PublicKey } from '@solana/web3.js';

interface LimitOrder {
  id: string;
  type: 'limit' | 'stop-loss' | 'dca';
  pool: PoolInfo;
  side: 'buy' | 'sell';
  triggerPrice: number;
  amount: number;
  status: 'pending' | 'filled' | 'cancelled';
  createdAt: Date;
  filledAt?: Date;
}

interface DCAStrategy {
  id: string;
  pool: PoolInfo;
  side: 'buy' | 'sell';
  totalAmount: number;
  frequency: 'hourly' | 'daily' | 'weekly';
  intervalAmount: number;
  executed: number;
  remaining: number;
  status: 'active' | 'completed' | 'paused';
  createdAt: Date;
  nextExecution: Date;
}

export default function AdvancedTradingFeatures() {
  const { connected } = useWallet();
  const { pools, loading: poolsLoading } = useDLMMPools();
  const [activeTab, setActiveTab] = useState<'limit' | 'stop-loss' | 'dca' | 'advanced'>('limit');
  const [orders, setOrders] = useState<LimitOrder[]>([]);
  const [dcaStrategies, setDCAStrategies] = useState<DCAStrategy[]>([]);

  // Form states
  const [selectedPool, setSelectedPool] = useState<PoolInfo | null>(null);
  const [orderSide, setOrderSide] = useState<'buy' | 'sell'>('buy');
  const [triggerPrice, setTriggerPrice] = useState('');
  const [orderAmount, setOrderAmount] = useState('');

  // Mock data for demonstration
  useEffect(() => {
    if (pools.length > 0) {
      setOrders([
        {
          id: '1',
          type: 'limit',
          pool: pools[0],
          side: 'buy',
          triggerPrice: 95.0,
          amount: 100,
          status: 'pending',
          createdAt: new Date(Date.now() - 2 * 60 * 60 * 1000),
        },
        {
          id: '2',
          type: 'stop-loss',
          pool: pools[0],
          side: 'sell',
          triggerPrice: 90.0,
          amount: 50,
          status: 'pending',
          createdAt: new Date(Date.now() - 1 * 60 * 60 * 1000),
        }
      ]);

      setDCAStrategies([
        {
          id: '1',
          pool: pools[0],
          side: 'buy',
          totalAmount: 1000,
          frequency: 'daily',
          intervalAmount: 50,
          executed: 10,
          remaining: 10,
          status: 'active',
          createdAt: new Date(Date.now() - 10 * 24 * 60 * 60 * 1000),
          nextExecution: new Date(Date.now() + 2 * 60 * 60 * 1000),
        }
      ]);
    }
  }, [pools]);

  const createOrder = async (type: 'limit' | 'stop-loss') => {
    if (!selectedPool || !triggerPrice || !orderAmount) return;

    const newOrder: LimitOrder = {
      id: Date.now().toString(),
      type,
      pool: selectedPool,
      side: orderSide,
      triggerPrice: parseFloat(triggerPrice),
      amount: parseFloat(orderAmount),
      status: 'pending',
      createdAt: new Date(),
    };

    // In a real implementation, submit to DLMM smart contract
    console.log('Creating order:', newOrder);
    setOrders(prev => [...prev, newOrder]);
    
    // Reset form
    setTriggerPrice('');
    setOrderAmount('');
    
    // Mock success message
    alert(`${type} order created successfully!`);
  };

  const cancelOrder = async (orderId: string) => {
    // In real implementation, cancel on-chain order
    setOrders(prev => prev.map(order => 
      order.id === orderId ? { ...order, status: 'cancelled' as const } : order
    ));
  };

  if (!connected) {
    return (
      <div className="text-center py-12">
        <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
          <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" />
          </svg>
        </div>
        <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">Connect Your Wallet</h3>
        <p className="text-gray-600 dark:text-gray-400">
          Connect your wallet to access advanced trading features
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold">Advanced Trading</h2>
        <div className="flex items-center space-x-1 bg-gray-100 dark:bg-gray-800 p-1 rounded-lg">
          {[
            { key: 'limit', label: 'Limit Orders', icon: '📊' },
            { key: 'stop-loss', label: 'Stop Loss', icon: '🛡️' },
            { key: 'dca', label: 'DCA', icon: '🔄' },
            { key: 'advanced', label: 'Advanced', icon: '⚡' },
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

      {activeTab === 'limit' && (
        <LimitOrderPanel
          pools={pools}
          poolsLoading={poolsLoading}
          selectedPool={selectedPool}
          setSelectedPool={setSelectedPool}
          orderSide={orderSide}
          setOrderSide={setOrderSide}
          triggerPrice={triggerPrice}
          setTriggerPrice={setTriggerPrice}
          orderAmount={orderAmount}
          setOrderAmount={setOrderAmount}
          onCreateOrder={() => createOrder('limit')}
          orders={orders.filter(o => o.type === 'limit')}
          onCancelOrder={cancelOrder}
        />
      )}

      {activeTab === 'stop-loss' && (
        <StopLossPanel
          pools={pools}
          poolsLoading={poolsLoading}
          selectedPool={selectedPool}
          setSelectedPool={setSelectedPool}
          orderSide={orderSide}
          setOrderSide={setOrderSide}
          triggerPrice={triggerPrice}
          setTriggerPrice={setTriggerPrice}
          orderAmount={orderAmount}
          setOrderAmount={setOrderAmount}
          onCreateOrder={() => createOrder('stop-loss')}
          orders={orders.filter(o => o.type === 'stop-loss')}
          onCancelOrder={cancelOrder}
        />
      )}

      {activeTab === 'dca' && (
        <DCAPanel
          pools={pools}
          strategies={dcaStrategies}
          setStrategies={setDCAStrategies}
        />
      )}

      {activeTab === 'advanced' && (
        <AdvancedPanel pools={pools} />
      )}
    </div>
  );
}

function LimitOrderPanel({
  pools,
  poolsLoading,
  selectedPool,
  setSelectedPool,
  orderSide,
  setOrderSide,
  triggerPrice,
  setTriggerPrice,
  orderAmount,
  setOrderAmount,
  onCreateOrder,
  orders,
  onCancelOrder
}: {
  pools: PoolInfo[];
  poolsLoading: boolean;
  selectedPool: PoolInfo | null;
  setSelectedPool: (pool: PoolInfo | null) => void;
  orderSide: 'buy' | 'sell';
  setOrderSide: (side: 'buy' | 'sell') => void;
  triggerPrice: string;
  setTriggerPrice: (price: string) => void;
  orderAmount: string;
  setOrderAmount: (amount: string) => void;
  onCreateOrder: () => void;
  orders: LimitOrder[];
  onCancelOrder: (orderId: string) => void;
}) {
  return (
    <div className="grid gap-8 lg:grid-cols-3">
      {/* Create Limit Order */}
      <div className="lg:col-span-1">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold mb-4">Create Limit Order</h3>
          
          <div className="space-y-4">
            {/* Pool Selection */}
            <div>
              <label className="block text-sm font-medium mb-2">Select Pool</label>
              <select
                value={selectedPool?.publicKey.toString() || ''}
                onChange={(e) => setSelectedPool(pools.find(p => p.publicKey.toString() === e.target.value) || null)}
                className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2"
                disabled={poolsLoading}
              >
                <option value="">Choose a pool</option>
                {pools.map((pool) => (
                  <option key={pool.publicKey.toString()} value={pool.publicKey.toString()}>
                    {pool.name} - ${pool.currentPrice.toFixed(4)}
                  </option>
                ))}
              </select>
            </div>

            {/* Order Side */}
            <div>
              <label className="block text-sm font-medium mb-2">Order Type</label>
              <div className="flex rounded-lg border border-gray-300 dark:border-gray-600 overflow-hidden">
                <button
                  onClick={() => setOrderSide('buy')}
                  className={`flex-1 py-2 px-4 text-sm font-medium transition-colors ${
                    orderSide === 'buy'
                      ? 'bg-green-600 text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  Buy
                </button>
                <button
                  onClick={() => setOrderSide('sell')}
                  className={`flex-1 py-2 px-4 text-sm font-medium transition-colors ${
                    orderSide === 'sell'
                      ? 'bg-red-600 text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  Sell
                </button>
              </div>
            </div>

            {/* Trigger Price */}
            <div>
              <label className="block text-sm font-medium mb-2">Trigger Price ($)</label>
              <input
                type="number"
                step="0.0001"
                value={triggerPrice}
                onChange={(e) => setTriggerPrice(e.target.value)}
                className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2"
                placeholder="0.0000"
              />
              {selectedPool && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Current price: ${selectedPool.currentPrice.toFixed(4)}
                </p>
              )}
            </div>

            {/* Amount */}
            <div>
              <label className="block text-sm font-medium mb-2">Amount ($)</label>
              <input
                type="number"
                value={orderAmount}
                onChange={(e) => setOrderAmount(e.target.value)}
                className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2"
                placeholder="0.00"
              />
            </div>

            {/* Create Order Button */}
            <button
              onClick={onCreateOrder}
              disabled={!selectedPool || !triggerPrice || !orderAmount}
              className="w-full bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white font-medium py-3 px-4 rounded-lg transition-colors"
            >
              Create Limit Order
            </button>
          </div>
        </div>
      </div>

      {/* Active Orders */}
      <div className="lg:col-span-2">
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700">
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <h3 className="text-lg font-semibold">Active Limit Orders</h3>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead className="bg-gray-50 dark:bg-gray-700">
                <tr>
                  <th className="text-left py-3 px-6 font-medium">Pool</th>
                  <th className="text-left py-3 px-6 font-medium">Side</th>
                  <th className="text-left py-3 px-6 font-medium">Trigger Price</th>
                  <th className="text-left py-3 px-6 font-medium">Amount</th>
                  <th className="text-left py-3 px-6 font-medium">Status</th>
                  <th className="text-left py-3 px-6 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
                {orders.length === 0 ? (
                  <tr>
                    <td colSpan={6} className="py-8 text-center text-gray-500 dark:text-gray-400">
                      No active limit orders
                    </td>
                  </tr>
                ) : (
                  orders.map((order) => (
                    <tr key={order.id} className="hover:bg-gray-50 dark:hover:bg-gray-700">
                      <td className="py-4 px-6 font-medium">{order.pool.name}</td>
                      <td className="py-4 px-6">
                        <span className={`px-2 py-1 text-xs font-medium rounded ${
                          order.side === 'buy'
                            ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400'
                            : 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400'
                        }`}>
                          {order.side.toUpperCase()}
                        </span>
                      </td>
                      <td className="py-4 px-6 font-mono">${order.triggerPrice.toFixed(4)}</td>
                      <td className="py-4 px-6">${order.amount.toFixed(2)}</td>
                      <td className="py-4 px-6">
                        <span className={`px-2 py-1 text-xs font-medium rounded ${
                          order.status === 'pending'
                            ? 'bg-yellow-100 dark:bg-yellow-900/20 text-yellow-800 dark:text-yellow-400'
                            : order.status === 'filled'
                            ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400'
                            : 'bg-red-100 dark:bg-red-900/20 text-red-800 dark:text-red-400'
                        }`}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4 px-6">
                        {order.status === 'pending' && (
                          <button
                            onClick={() => onCancelOrder(order.id)}
                            className="text-red-600 hover:text-red-800 dark:text-red-400 dark:hover:text-red-300 text-sm font-medium"
                          >
                            Cancel
                          </button>
                        )}
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}

function StopLossPanel({
  pools,
  poolsLoading,
  selectedPool,
  setSelectedPool,
  orderSide,
  setOrderSide,
  triggerPrice,
  setTriggerPrice,
  orderAmount,
  setOrderAmount,
  onCreateOrder,
  orders,
  onCancelOrder
}: {
  pools: PoolInfo[];
  poolsLoading: boolean;
  selectedPool: PoolInfo | null;
  setSelectedPool: (pool: PoolInfo | null) => void;
  orderSide: 'buy' | 'sell';
  setOrderSide: (side: 'buy' | 'sell') => void;
  triggerPrice: string;
  setTriggerPrice: (price: string) => void;
  orderAmount: string;
  setOrderAmount: (amount: string) => void;
  onCreateOrder: () => void;
  orders: LimitOrder[];
  onCancelOrder: (orderId: string) => void;
}) {
  return (
    <div className="space-y-6">
      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg p-4">
        <div className="flex items-start space-x-3">
          <svg className="w-5 h-5 text-amber-600 dark:text-amber-400 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
          </svg>
          <div>
            <h3 className="text-sm font-medium text-amber-800 dark:text-amber-200">Stop-Loss Orders</h3>
            <p className="text-sm text-amber-700 dark:text-amber-300 mt-1">
              Stop-loss orders help protect your positions by automatically selling when price reaches a trigger level.
            </p>
          </div>
        </div>
      </div>

      <LimitOrderPanel
        pools={pools}
        poolsLoading={poolsLoading}
        selectedPool={selectedPool}
        setSelectedPool={setSelectedPool}
        orderSide={orderSide}
        setOrderSide={setOrderSide}
        triggerPrice={triggerPrice}
        setTriggerPrice={setTriggerPrice}
        orderAmount={orderAmount}
        setOrderAmount={setOrderAmount}
        onCreateOrder={onCreateOrder}
        orders={orders}
        onCancelOrder={onCancelOrder}
      />
    </div>
  );
}

function DCAPanel({
  pools,
  strategies,
  setStrategies
}: {
  pools: PoolInfo[];
  strategies: DCAStrategy[];
  setStrategies: React.Dispatch<React.SetStateAction<DCAStrategy[]>>;
}) {
  const [showCreateForm, setShowCreateForm] = useState(false);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold">Dollar Cost Averaging (DCA)</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
            Automatically invest a fixed amount at regular intervals to reduce volatility impact
          </p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
        >
          Create DCA Strategy
        </button>
      </div>

      {/* Active Strategies */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {strategies.map((strategy) => (
          <div key={strategy.id} className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
            <div className="flex items-center justify-between mb-4">
              <h4 className="font-semibold">{strategy.pool.name}</h4>
              <span className={`px-2 py-1 text-xs font-medium rounded ${
                strategy.status === 'active'
                  ? 'bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400'
                  : strategy.status === 'completed'
                  ? 'bg-blue-100 dark:bg-blue-900/20 text-blue-800 dark:text-blue-400'
                  : 'bg-gray-100 dark:bg-gray-900/20 text-gray-800 dark:text-gray-400'
              }`}>
                {strategy.status}
              </span>
            </div>
            
            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Total Amount:</span>
                <span className="font-medium">${strategy.totalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Frequency:</span>
                <span className="font-medium capitalize">{strategy.frequency}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Per Interval:</span>
                <span className="font-medium">${strategy.intervalAmount.toFixed(2)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Progress:</span>
                <span className="font-medium">{strategy.executed}/{strategy.executed + strategy.remaining}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600 dark:text-gray-400">Next Execution:</span>
                <span className="font-medium text-xs">{strategy.nextExecution.toLocaleTimeString()}</span>
              </div>
            </div>

            {/* Progress Bar */}
            <div className="mt-4">
              <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
                <div
                  className="bg-purple-600 h-2 rounded-full transition-all duration-300"
                  style={{ width: `${(strategy.executed / (strategy.executed + strategy.remaining)) * 100}%` }}
                ></div>
              </div>
            </div>

            <div className="flex space-x-2 mt-4">
              <button className="flex-1 text-sm bg-purple-600 hover:bg-purple-700 text-white py-2 px-3 rounded transition-colors">
                {strategy.status === 'active' ? 'Pause' : 'Resume'}
              </button>
              <button className="flex-1 text-sm border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 py-2 px-3 rounded transition-colors">
                Modify
              </button>
            </div>
          </div>
        ))}

        {strategies.length === 0 && (
          <div className="col-span-full text-center py-12">
            <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
              <svg className="w-8 h-8 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">No DCA Strategies</h3>
            <p className="text-gray-600 dark:text-gray-400 mb-6">
              Create your first DCA strategy to start automated investing
            </p>
            <button
              onClick={() => setShowCreateForm(true)}
              className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
            >
              Create DCA Strategy
            </button>
          </div>
        )}
      </div>

      {/* Create DCA Modal */}
      {showCreateForm && (
        <DCACreateModal
          pools={pools}
          onClose={() => setShowCreateForm(false)}
          onSuccess={(newStrategy) => {
            setStrategies(prev => [...prev, newStrategy]);
            setShowCreateForm(false);
          }}
        />
      )}
    </div>
  );
}

function DCACreateModal({
  pools,
  onClose,
  onSuccess
}: {
  pools: PoolInfo[];
  onClose: () => void;
  onSuccess: (strategy: DCAStrategy) => void;
}) {
  const [selectedPool, setSelectedPool] = useState<PoolInfo | null>(null);
  const [side, setSide] = useState<'buy' | 'sell'>('buy');
  const [totalAmount, setTotalAmount] = useState('');
  const [frequency, setFrequency] = useState<'hourly' | 'daily' | 'weekly'>('daily');
  const [intervalAmount, setIntervalAmount] = useState('');

  const handleCreate = () => {
    if (!selectedPool || !totalAmount || !intervalAmount) return;

    const newStrategy: DCAStrategy = {
      id: Date.now().toString(),
      pool: selectedPool,
      side,
      totalAmount: parseFloat(totalAmount),
      frequency,
      intervalAmount: parseFloat(intervalAmount),
      executed: 0,
      remaining: Math.ceil(parseFloat(totalAmount) / parseFloat(intervalAmount)),
      status: 'active',
      createdAt: new Date(),
      nextExecution: new Date(Date.now() + (frequency === 'hourly' ? 60 * 60 * 1000 : frequency === 'daily' ? 24 * 60 * 60 * 1000 : 7 * 24 * 60 * 60 * 1000)),
    };

    onSuccess(newStrategy);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-lg w-full">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Create DCA Strategy</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="space-y-4">
            {/* Pool Selection */}
            <div>
              <label className="block text-sm font-medium mb-2">Select Pool</label>
              <select
                value={selectedPool?.publicKey.toString() || ''}
                onChange={(e) => setSelectedPool(pools.find(p => p.publicKey.toString() === e.target.value) || null)}
                className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2"
              >
                <option value="">Choose a pool</option>
                {pools.map((pool) => (
                  <option key={pool.publicKey.toString()} value={pool.publicKey.toString()}>
                    {pool.name}
                  </option>
                ))}
              </select>
            </div>

            {/* Side Selection */}
            <div>
              <label className="block text-sm font-medium mb-2">Strategy Type</label>
              <div className="flex rounded-lg border border-gray-300 dark:border-gray-600 overflow-hidden">
                <button
                  onClick={() => setSide('buy')}
                  className={`flex-1 py-2 px-4 text-sm font-medium transition-colors ${
                    side === 'buy'
                      ? 'bg-green-600 text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  Buy (Accumulate)
                </button>
                <button
                  onClick={() => setSide('sell')}
                  className={`flex-1 py-2 px-4 text-sm font-medium transition-colors ${
                    side === 'sell'
                      ? 'bg-red-600 text-white'
                      : 'bg-white dark:bg-gray-800 text-gray-700 dark:text-gray-300'
                  }`}
                >
                  Sell (Take Profit)
                </button>
              </div>
            </div>

            {/* Total Amount */}
            <div>
              <label className="block text-sm font-medium mb-2">Total Amount ($)</label>
              <input
                type="number"
                value={totalAmount}
                onChange={(e) => setTotalAmount(e.target.value)}
                className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2"
                placeholder="1000.00"
              />
            </div>

            {/* Frequency */}
            <div>
              <label className="block text-sm font-medium mb-2">Frequency</label>
              <select
                value={frequency}
                onChange={(e) => setFrequency(e.target.value as typeof frequency)}
                className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2"
              >
                <option value="hourly">Hourly</option>
                <option value="daily">Daily</option>
                <option value="weekly">Weekly</option>
              </select>
            </div>

            {/* Amount per Interval */}
            <div>
              <label className="block text-sm font-medium mb-2">Amount per Interval ($)</label>
              <input
                type="number"
                value={intervalAmount}
                onChange={(e) => setIntervalAmount(e.target.value)}
                className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2"
                placeholder="50.00"
              />
              {totalAmount && intervalAmount && (
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1">
                  Will execute {Math.ceil(parseFloat(totalAmount) / parseFloat(intervalAmount))} times
                </p>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex space-x-3 pt-4">
              <button
                onClick={onClose}
                className="flex-1 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 font-medium py-2 px-4 rounded-lg transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleCreate}
                disabled={!selectedPool || !totalAmount || !intervalAmount}
                className="flex-1 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-lg transition-colors"
              >
                Create Strategy
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function AdvancedPanel({ pools }: { pools: PoolInfo[] }) {
  return (
    <div className="space-y-6">
      <div className="grid gap-6 md:grid-cols-2">
        {/* Arbitrage Opportunities */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold mb-4">Arbitrage Opportunities</h3>
          <div className="space-y-3">
            {pools.slice(0, 2).map((pool, index) => (
              <div key={index} className="p-3 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                <div className="flex items-center justify-between">
                  <span className="font-medium">{pool.name}</span>
                  <span className="text-green-600 dark:text-green-400 font-bold">+{(Math.random() * 2 + 0.5).toFixed(2)}%</span>
                </div>
                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                  Price difference detected between exchanges
                </p>
              </div>
            ))}
          </div>
          <button className="w-full mt-4 bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
            View All Opportunities
          </button>
        </div>

        {/* Flash Loan Integration */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold mb-4">Flash Loan Strategies</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Execute complex trading strategies using flash loans for maximum capital efficiency.
          </p>
          <div className="space-y-3">
            <button className="w-full text-left p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="font-medium">Arbitrage + Flash Loan</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Automated arbitrage with borrowed capital</div>
            </button>
            <button className="w-full text-left p-3 border border-gray-200 dark:border-gray-700 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors">
              <div className="font-medium">Liquidation Protection</div>
              <div className="text-xs text-gray-500 dark:text-gray-400">Prevent liquidation using flash loans</div>
            </button>
          </div>
        </div>

        {/* Portfolio Hedging */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold mb-4">Portfolio Hedging</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Protect your DLMM positions against market volatility.
          </p>
          <div className="space-y-3">
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <span className="text-sm">Delta-neutral hedging</span>
              <button className="text-purple-600 dark:text-purple-400 text-sm font-medium">Enable</button>
            </div>
            <div className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
              <span className="text-sm">Impermanent loss protection</span>
              <button className="text-purple-600 dark:text-purple-400 text-sm font-medium">Configure</button>
            </div>
          </div>
        </div>

        {/* MEV Protection */}
        <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6">
          <h3 className="text-lg font-semibold mb-4">MEV Protection</h3>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-4">
            Protect your trades from MEV attacks and sandwich bots.
          </p>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm">Private mempool</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 dark:peer-focus:ring-purple-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-purple-600"></div>
              </label>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm">Anti-sandwich protection</span>
              <label className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" defaultChecked className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-purple-300 dark:peer-focus:ring-purple-800 rounded-full peer dark:bg-gray-700 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all dark:border-gray-600 peer-checked:bg-purple-600"></div>
              </label>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}