'use client';

import { useWallet } from '@solana/wallet-adapter-react';
import WalletButton from './WalletButton';

export default function Navbar() {
  const { publicKey } = useWallet();

  return (
    <nav className="bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center space-x-2">
          <h1 className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
            Saros DLMM Demo
          </h1>
        </div>
        
        <div className="flex items-center space-x-4">
          {publicKey && (
            <div className="hidden sm:flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-300">
              <span>Connected:</span>
              <span className="font-mono text-xs">
                {publicKey.toString().slice(0, 4)}...{publicKey.toString().slice(-4)}
              </span>
            </div>
          )}
          <WalletButton />
        </div>
      </div>
    </nav>
  );
}