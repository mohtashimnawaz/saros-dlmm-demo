'use client';

import { useState } from 'react';
import { useWallet } from '@solana/wallet-adapter-react';
import { useDLMMPositions, useDLMMPools, DLMMPosition, PoolInfo } from '../hooks/useDLMM';

export default function LPPositionManager() {
  const { connected } = useWallet();
  const { positions, loading: positionsLoading, error: positionsError, refetch: refetchPositions } = useDLMMPositions();
  const { pools, loading: poolsLoading } = useDLMMPools();
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [selectedPool, setSelectedPool] = useState<PoolInfo | null>(null);

  if (!connected) {
    return (
      <div className="text-center text-gray-500 dark:text-gray-400 py-8">
        Connect your wallet to view LP positions
      </div>
    );
  }

  if (positionsLoading) {
    return (
      <div className="flex items-center justify-center py-8">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600"></div>
        <span className="ml-3 text-gray-600 dark:text-gray-400">Loading positions...</span>
      </div>
    );
  }

  if (positionsError) {
    return (
      <div className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 text-red-800 dark:text-red-400">
        <h3 className="font-medium">Error loading positions</h3>
        <p className="text-sm mt-1">{positionsError}</p>
        <button 
          onClick={refetchPositions}
          className="mt-2 text-sm underline hover:no-underline"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold">Your LP Positions</h2>
        <button
          onClick={() => setShowCreateForm(true)}
          className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors flex items-center space-x-2"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
          </svg>
          <span>New Position</span>
        </button>
      </div>

      {positions.length === 0 ? (
        <div className="text-center py-12">
          <div className="w-24 h-24 mx-auto mb-6 bg-gray-100 dark:bg-gray-800 rounded-full flex items-center justify-center">
            <svg className="w-12 h-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
            </svg>
          </div>
          <h3 className="text-xl font-semibold text-gray-900 dark:text-white mb-2">No LP positions found</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Start earning fees by providing liquidity to DLMM pools
          </p>
          <button
            onClick={() => setShowCreateForm(true)}
            className="bg-purple-600 hover:bg-purple-700 text-white font-medium py-3 px-6 rounded-lg transition-colors"
          >
            Create Your First Position
          </button>
        </div>
      ) : (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {positions.map((position, index) => (
            <PositionCard key={position.publicKey.toString()} position={position} />
          ))}
        </div>
      )}

      {/* Create Position Modal */}
      {showCreateForm && (
        <CreatePositionModal
          pools={pools}
          loading={poolsLoading}
          onClose={() => setShowCreateForm(false)}
          onSuccess={() => {
            setShowCreateForm(false);
            refetchPositions();
          }}
        />
      )}
    </div>
  );
}

function PositionCard({ position }: { position: DLMMPosition }) {
  const [showDetails, setShowDetails] = useState(false);

  const getTokenSymbol = (tokenAddress: string) => {
    // Simple mapping for demo purposes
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

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg border border-gray-200 dark:border-gray-700 p-6 hover:shadow-lg transition-shadow">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold">{tokenXSymbol}/{tokenYSymbol}</h3>
        <span className="px-2 py-1 bg-green-100 dark:bg-green-900/20 text-green-800 dark:text-green-400 text-xs font-medium rounded">
          Active
        </span>
      </div>

      <div className="space-y-3 text-sm">
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">Total Value:</span>
          <span className="font-medium">${position.positionUsdValue.toLocaleString()}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">Fees Earned:</span>
          <span className="text-green-600 dark:text-green-400 font-medium">${position.feesEarned.toFixed(2)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">APR:</span>
          <span className="font-medium">{position.apr.toFixed(1)}%</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">{tokenXSymbol} Amount:</span>
          <span className="font-medium">{position.totalXAmount.toFixed(4)}</span>
        </div>
        <div className="flex justify-between">
          <span className="text-gray-600 dark:text-gray-400">{tokenYSymbol} Amount:</span>
          <span className="font-medium">{position.totalYAmount.toFixed(4)}</span>
        </div>
      </div>

      <div className="flex space-x-2 mt-6">
        <button
          onClick={() => setShowDetails(true)}
          className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors"
        >
          Manage
        </button>
        <button className="flex-1 border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 font-medium py-2 px-4 rounded-lg transition-colors">
          Remove
        </button>
      </div>

      {/* Position Details Modal */}
      {showDetails && (
        <PositionDetailsModal
          position={position}
          tokenXSymbol={tokenXSymbol}
          tokenYSymbol={tokenYSymbol}
          onClose={() => setShowDetails(false)}
        />
      )}
    </div>
  );
}

function CreatePositionModal({ 
  pools, 
  loading, 
  onClose, 
  onSuccess 
}: { 
  pools: PoolInfo[]; 
  loading: boolean; 
  onClose: () => void; 
  onSuccess: () => void; 
}) {
  const [selectedPool, setSelectedPool] = useState<PoolInfo | null>(null);
  const [tokenXAmount, setTokenXAmount] = useState('');
  const [tokenYAmount, setTokenYAmount] = useState('');
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');

  const handleCreate = async () => {
    // Mock implementation - in real app, use Saros DLMM SDK
    console.log('Creating position:', {
      pool: selectedPool,
      tokenXAmount,
      tokenYAmount,
      priceRange: { min: minPrice, max: maxPrice }
    });
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    onSuccess();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-lg w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Create LP Position</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {loading ? (
            <div className="text-center py-8">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-purple-600 mx-auto"></div>
              <span className="text-gray-600 dark:text-gray-400 mt-2">Loading pools...</span>
            </div>
          ) : (
            <div className="space-y-6">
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
                      {pool.name} - APR: {pool.apr.toFixed(1)}%
                    </option>
                  ))}
                </select>
              </div>

              {selectedPool && (
                <>
                  {/* Token Amounts */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        {selectedPool.tokenX.symbol} Amount
                      </label>
                      <input
                        type="number"
                        value={tokenXAmount}
                        onChange={(e) => setTokenXAmount(e.target.value)}
                        className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2"
                        placeholder="0.0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">
                        {selectedPool.tokenY.symbol} Amount
                      </label>
                      <input
                        type="number"
                        value={tokenYAmount}
                        onChange={(e) => setTokenYAmount(e.target.value)}
                        className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2"
                        placeholder="0.0"
                      />
                    </div>
                  </div>

                  {/* Price Range */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Min Price</label>
                      <input
                        type="number"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                        className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2"
                        placeholder="0.0"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium mb-2">Max Price</label>
                      <input
                        type="number"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        className="w-full bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-3 py-2"
                        placeholder="0.0"
                      />
                    </div>
                  </div>

                  {/* Pool Info */}
                  <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
                    <h3 className="font-medium mb-2">Pool Information</h3>
                    <div className="grid grid-cols-2 gap-2 text-sm">
                      <div>Current Price: ${selectedPool.currentPrice.toFixed(4)}</div>
                      <div>APR: {selectedPool.apr.toFixed(1)}%</div>
                      <div>TVL: ${selectedPool.tvl.toLocaleString()}</div>
                      <div>24h Volume: ${selectedPool.volume24h.toLocaleString()}</div>
                    </div>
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
                      disabled={!selectedPool || !tokenXAmount || !tokenYAmount || !minPrice || !maxPrice}
                      className="flex-1 bg-purple-600 hover:bg-purple-700 disabled:bg-gray-400 text-white font-medium py-2 px-4 rounded-lg transition-colors"
                    >
                      Create Position
                    </button>
                  </div>
                </>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function PositionDetailsModal({
  position,
  tokenXSymbol,
  tokenYSymbol,
  onClose
}: {
  position: DLMMPosition;
  tokenXSymbol: string;
  tokenYSymbol: string;
  onClose: () => void;
}) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white dark:bg-gray-800 rounded-lg max-w-2xl w-full max-h-[90vh] overflow-y-auto">
        <div className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">{tokenXSymbol}/{tokenYSymbol} Position Details</h2>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="grid gap-6">
            {/* Position Summary */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <h3 className="font-medium mb-3">Position Summary</h3>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Total Value:</span>
                  <div className="font-medium text-lg">${position.positionUsdValue.toLocaleString()}</div>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Fees Earned:</span>
                  <div className="font-medium text-lg text-green-600 dark:text-green-400">
                    ${position.feesEarned.toFixed(2)}
                  </div>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Current APR:</span>
                  <div className="font-medium text-lg">{position.apr.toFixed(2)}%</div>
                </div>
                <div>
                  <span className="text-gray-600 dark:text-gray-400">Active Bin ID:</span>
                  <div className="font-medium text-sm font-mono">{position.activeBin.binId}</div>
                </div>
              </div>
            </div>

            {/* Token Breakdown */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-lg p-4">
              <h3 className="font-medium mb-3">Token Breakdown</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">{tokenXSymbol} Amount:</span>
                  <span className="font-medium">{position.totalXAmount.toFixed(6)} {tokenXSymbol}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">{tokenYSymbol} Amount:</span>
                  <span className="font-medium">{position.totalYAmount.toFixed(6)} {tokenYSymbol}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Current Price:</span>
                  <span className="font-medium">${position.activeBin.price.toFixed(4)}</span>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex space-x-3">
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                Add Liquidity
              </button>
              <button className="flex-1 bg-orange-600 hover:bg-orange-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                Remove Liquidity
              </button>
              <button className="flex-1 bg-purple-600 hover:bg-purple-700 text-white font-medium py-2 px-4 rounded-lg transition-colors">
                Rebalance
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}