'use client';

import { WalletMultiButton } from '@solana/wallet-adapter-react-ui';

export default function WalletButton() {
  return (
    <WalletMultiButton className="!bg-gradient-to-r !from-purple-500 !to-blue-600 !rounded-lg !font-medium !px-6 !py-3 !text-white !transition-all !hover:scale-105 !hover:shadow-lg" />
  );
}