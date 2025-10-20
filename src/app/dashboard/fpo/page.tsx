'use client';

import { withAuth } from '@/components/withAuth';

function FPODashboard() {
  return (
    <div className="flex justify-center items-center h-full">
      <h2 className="text-2xl font-bold">🏢 FPO Dashboard</h2>
    </div>
  );
}

export default withAuth(FPODashboard, ['fpo']);
