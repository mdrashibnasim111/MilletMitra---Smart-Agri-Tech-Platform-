'use client';

import { withAuth } from '@/components/withAuth';

function FarmerDashboard() {
  return (
    <div className="flex justify-center items-center h-full">
      <h2 className="text-2xl font-bold">🌾 Farmer / SHGs Dashboard</h2>
    </div>
  );
}

export default withAuth(FarmerDashboard, ['farmer_shg']);
