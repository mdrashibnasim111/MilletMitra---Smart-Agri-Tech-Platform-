'use client';

import { withAuth } from '@/components/withAuth';

function ProcessorStartupDashboard() {
  return (
    <div className="flex justify-center items-center h-full">
      <h2 className="text-2xl font-bold">⚙️ Processor / Startups Dashboard</h2>
    </div>
  );
}

export default withAuth(ProcessorStartupDashboard, ['processor_startup']);
