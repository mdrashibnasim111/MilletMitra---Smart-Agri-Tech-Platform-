'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

export default function SplashPage() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push('/home');
    }, 3000); // Redirect after 3 seconds to match animation time

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <div className="relative flex flex-col min-h-screen w-full justify-between items-center p-8">
      <div className="flex-grow flex flex-col items-center justify-center w-full">
        <div className="w-full max-w-xs aspect-square rounded-full overflow-hidden mb-8">
          <div
            className="w-full h-full bg-center bg-no-repeat bg-cover"
            style={{
              backgroundImage:
                'url("https://lh3.googleusercontent.com/aida-public/AB6AXuDkk8NdI_0VbTedNLF95FD7cKqUeE4fVXMdNH4hbKePzEPdK4FVXkMj28GhTXpWyrq1VmrMcVEctqtVF-39lVBcdPH0yJ9G3KEkgHAu_KMvIU6UbAxVJ2OugDLylon-03WcIGvq7_5CizIkqKtvZqkX1sRhvcxbm713JGI6QMrT4bedFloS3GTIoYSJcxVRDGq0vSCIrVQsH_l-vgaPD9cOWd7o4IuZ28i_YA7_b7cGU1W_rEpCaS__OPxBEUTxAsAJDnE3cYmydV4")',
            }}
          ></div>
        </div>
      </div>
      <div className="w-full max-w-md text-center">
        <h1 className="text-2xl font-bold text-gray-800 dark:text-white leading-tight tracking-tight mb-4">
          Connecting Farmers, SHGs, FPOs, Processors, and Consumers
        </h1>
        <div className="w-full bg-primary/20 dark:bg-primary/30 rounded-full h-2.5">
          <div className="bg-primary h-2.5 rounded-full progress-bar" style={{ animation: 'fill-progress 2.5s ease-in-out forwards' }}></div>
        </div>
      </div>
    </div>
  );
}

const fillProgress = `
  @keyframes fill-progress {
    from {
      width: 0%;
    }
    to {
      width: 100%;
    }
  }
`;

function GlobalStyles() {
  return <style>{fillProgress}</style>;
}
