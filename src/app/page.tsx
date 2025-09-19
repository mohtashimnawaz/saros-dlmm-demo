'use client';

import { useDeviceInfo } from '../hooks/useDevice';
import Navbar from '../components/Navbar';
import Dashboard from '../components/Dashboard';
import MobileDashboard from '../components/MobileDashboard';

export default function Home() {
  const { isMobile } = useDeviceInfo();

  if (isMobile) {
    return <MobileDashboard />;
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navbar />
      <Dashboard />
    </div>
  );
}
