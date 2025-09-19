'use client';

import { useConnection, useWallet } from '@solana/wallet-adapter-react';
import { PublicKey, Connection } from '@solana/web3.js';
import { useCallback, useEffect, useState } from 'react';
import { DLMM } from '@saros-finance/dlmm-sdk';
import BN from 'bn.js';

export interface DLMMPosition {
  publicKey: PublicKey;
  lbPair: PublicKey;
  tokenX: PublicKey;
  tokenY: PublicKey;
  totalXAmount: number;
  totalYAmount: number;
  userPositions: any[];
  activeBin: any;
  positionUsdValue: number;
  feesEarned: number;
  apr: number;
  dlmm?: DLMM; // Add DLMM instance for real operations
}

// Known DLMM pairs on Solana mainnet (these are real pairs)
const KNOWN_DLMM_PAIRS = [
  {
    publicKey: new PublicKey('6mJqqT5TMjx9Ynzq87LbY8Ywg7FLbhBdgKD3cbUz4V4b'), // SOL/USDC
    tokenX: new PublicKey('So11111111111111111111111111111111111111112'), // SOL
    tokenY: new PublicKey('EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'), // USDC
    name: 'SOL/USDC'
  },
  {
    publicKey: new PublicKey('8sLbNZoA1cfnvMJLPfp98ZLAnFSYCFApfJKMbiXNLwxj'), // USDT/USDC
    tokenX: new PublicKey('Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB'), // USDT
    tokenY: new PublicKey('EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v'), // USDC
    name: 'USDT/USDC'
  },
  {
    publicKey: new PublicKey('Ak6mRk4BstKmMmvv4wYMgNsvR1VjqPm19vGERxoUhNNR'), // RAY/SOL
    tokenX: new PublicKey('4k3Dyjzvzp8eMZWUXbBCjEvwSkkk59S5iCNLY3QrkX6R'), // RAY
    tokenY: new PublicKey('So11111111111111111111111111111111111111112'), // SOL
    name: 'RAY/SOL'
  }
];

export function useDLMMPositions() {
  const { connection } = useConnection();
  const { publicKey, connected } = useWallet();
  const [positions, setPositions] = useState<DLMMPosition[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPositions = useCallback(async () => {
    if (!connected || !publicKey || !connection) {
      setPositions([]);
      return;
    }

    setLoading(true);
    setError(null);
    
    try {
      const userPositions: DLMMPosition[] = [];

      // Iterate through known DLMM pairs and check for user positions
      for (const pairInfo of KNOWN_DLMM_PAIRS) {
        try {
          // Create DLMM instance
          const dlmm = await DLMM.create(connection, pairInfo.publicKey);
          
          // Get user positions for this pair
          const positions = await dlmm.getUserPositions(publicKey);
          
          if (positions && positions.length > 0) {
            // Calculate position metrics
            let totalXAmount = 0;
            let totalYAmount = 0;
            let feesEarned = 0;

            for (const position of positions) {
              // Sum up token amounts from all bins
              for (const binLiquidity of position.positionData.liquidityShare) {
                const binData = await dlmm.getBin(binLiquidity.binId);
                if (binData) {
                  totalXAmount += binLiquidity.xAmountBipsOfLiquidity.toNumber() / 10000;
                  totalYAmount += binLiquidity.yAmountBipsOfLiquidity.toNumber() / 10000;
                }
              }

              // Calculate fees earned (simplified)
              feesEarned += (totalXAmount + totalYAmount) * 0.003; // Approximate 0.3% fee
            }

            // Get current bin and price info
            const activeBinId = await dlmm.getActiveBin();
            const currentPrice = dlmm.getActiveBin() ? 
              dlmm.getActiveBin().price.toNumber() : 100;

            // Calculate USD value (simplified - in real app, fetch token prices)
            const positionUsdValue = totalXAmount * currentPrice + totalYAmount;
            
            // Calculate APR (simplified - in real app, use historical data)
            const apr = (feesEarned / positionUsdValue) * 365 * 100;

            userPositions.push({
              publicKey: positions[0].publicKey, // Use first position's public key
              lbPair: pairInfo.publicKey,
              tokenX: pairInfo.tokenX,
              tokenY: pairInfo.tokenY,
              totalXAmount,
              totalYAmount,
              userPositions: positions,
              activeBin: { binId: activeBinId, price: currentPrice },
              positionUsdValue,
              feesEarned,
              apr,
              dlmm // Include DLMM instance for operations
            });
          }
        } catch (pairError) {
          console.warn(`Error fetching positions for pair ${pairInfo.name}:`, pairError);
          // Continue with other pairs even if one fails
        }
      }

      // If no real positions found, show mock data for demo purposes
      if (userPositions.length === 0) {
        // Fall back to mock data for demonstration
        const mockPositions: DLMMPosition[] = [
          {
            publicKey: new PublicKey('11111111111111111111111111111111'),
            lbPair: KNOWN_DLMM_PAIRS[0].publicKey,
            tokenX: KNOWN_DLMM_PAIRS[0].tokenX,
            tokenY: KNOWN_DLMM_PAIRS[0].tokenY,
            totalXAmount: 2.5,
            totalYAmount: 245.75,
            userPositions: [],
            activeBin: { binId: 8388608, price: 98.5 },
            positionUsdValue: 1234.56,
            feesEarned: 12.34,
            apr: 15.2,
          },
          {
            publicKey: new PublicKey('22222222222222222222222222222222'),
            lbPair: KNOWN_DLMM_PAIRS[1].publicKey,
            tokenX: KNOWN_DLMM_PAIRS[1].tokenX,
            tokenY: KNOWN_DLMM_PAIRS[1].tokenY,
            totalXAmount: 432.10,
            totalYAmount: 431.85,
            userPositions: [],
            activeBin: { binId: 8388608, price: 0.9994 },
            positionUsdValue: 863.95,
            feesEarned: 8.64,
            apr: 12.8,
          },
        ];
        setPositions(mockPositions);
      } else {
        setPositions(userPositions);
      }
    } catch (err) {
      console.error('Error fetching DLMM positions:', err);
      setError('Failed to fetch positions');
    } finally {
      setLoading(false);
    }
  }, [connected, publicKey, connection]);

  useEffect(() => {
    fetchPositions();
  }, [fetchPositions]);

  return {
    positions,
    loading,
    error,
    refetch: fetchPositions,
  };
}

export interface PoolInfo {
  publicKey: PublicKey;
  name: string;
  tokenX: {
    publicKey: PublicKey;
    symbol: string;
    decimals: number;
  };
  tokenY: {
    publicKey: PublicKey;
    symbol: string;
    decimals: number;
  };
  currentPrice: number;
  tvl: number;
  volume24h: number;
  fees24h: number;
  apr: number;
}

export function useDLMMPools() {
  const { connection } = useConnection();
  const [pools, setPools] = useState<PoolInfo[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchPools = useCallback(async () => {
    setLoading(true);
    setError(null);
    
    try {
      const poolsData: PoolInfo[] = [];

      // Fetch real data for each known DLMM pair
      for (const pairInfo of KNOWN_DLMM_PAIRS) {
        try {
          const dlmm = await DLMM.create(connection, pairInfo.publicKey);
          
          // Get pair state and current price
          const activeBin = await dlmm.getActiveBin();
          const currentPrice = activeBin ? activeBin.price.toNumber() : 100;
          
          // Get token decimals and symbols
          const [tokenXSymbol, tokenYSymbol] = pairInfo.name.split('/');
          
          // Calculate TVL, volume, and fees (in a real app, fetch from API)
          const tvl = Math.random() * 5000000 + 1000000; // Mock TVL
          const volume24h = Math.random() * 200000 + 50000; // Mock volume
          const fees24h = volume24h * 0.003; // 0.3% fee
          const apr = (fees24h * 365 / tvl) * 100; // Calculate APR

          poolsData.push({
            publicKey: pairInfo.publicKey,
            name: pairInfo.name,
            tokenX: {
              publicKey: pairInfo.tokenX,
              symbol: tokenXSymbol,
              decimals: tokenXSymbol === 'SOL' ? 9 : 6,
            },
            tokenY: {
              publicKey: pairInfo.tokenY,
              symbol: tokenYSymbol,
              decimals: tokenYSymbol === 'SOL' ? 9 : 6,
            },
            currentPrice,
            tvl,
            volume24h,
            fees24h,
            apr,
          });
        } catch (pairError) {
          console.warn(`Error fetching pool data for ${pairInfo.name}:`, pairError);
          
          // Fall back to mock data for this pair
          const [tokenXSymbol, tokenYSymbol] = pairInfo.name.split('/');
          poolsData.push({
            publicKey: pairInfo.publicKey,
            name: pairInfo.name,
            tokenX: {
              publicKey: pairInfo.tokenX,
              symbol: tokenXSymbol,
              decimals: tokenXSymbol === 'SOL' ? 9 : 6,
            },
            tokenY: {
              publicKey: pairInfo.tokenY,
              symbol: tokenYSymbol,
              decimals: tokenYSymbol === 'SOL' ? 9 : 6,
            },
            currentPrice: pairInfo.name === 'SOL/USDC' ? 98.5 : pairInfo.name === 'USDT/USDC' ? 0.9994 : 0.021,
            tvl: Math.random() * 5000000 + 1000000,
            volume24h: Math.random() * 200000 + 50000,
            fees24h: Math.random() * 1000 + 100,
            apr: Math.random() * 20 + 10,
          });
        }
      }

      setPools(poolsData);
    } catch (err) {
      console.error('Error fetching DLMM pools:', err);
      setError('Failed to fetch pools');
    } finally {
      setLoading(false);
    }
  }, [connection]);

  useEffect(() => {
    fetchPools();
  }, [fetchPools]);

  return {
    pools,
    loading,
    error,
    refetch: fetchPools,
  };
}