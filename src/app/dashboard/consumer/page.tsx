'use client';

import { withAuth } from '@/components/withAuth';

function ConsumerDashboard() {
  return (
    <div className="flex justify-center items-center h-full">
      <h2 className="text-2xl font-bold">🛒 Consumer Dashboard</h2>
    </div>
  );
}

export default withAuth(ConsumerDashboard, ['consumer']);
