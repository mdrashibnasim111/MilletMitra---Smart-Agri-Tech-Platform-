
'use client';

import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import Image from 'next/image';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/navigation';

const governmentSchemes = [
  {
    title: 'Odisha Millet Mission',
    description: 'Comprehensive support for millet cultivation and promotion in Odisha, fostering sustainable farming practices.',
    imageUrl: 'https://images.unsplash.com/photo-1627923227318-c8631583272e?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    imageAlt: 'Vibrant millet field with happy farmers, symbolizing growth and community prosperity',
    tags: ['Subsidy', 'State: Odisha', 'For Farmers'],
    impact: 'Empowering local farmers with better yields and market access, contributing to food security and rural development in the region.',
    link: '#',
  },
  {
    title: 'PM Fasal Bima Yojana - Millets',
    description: 'A robust crop insurance scheme for millet farmers, providing financial protection against unforeseen yield losses due to natural calamities.',
    imageUrl: 'https://images.unsplash.com/photo-1615880798725-797c62d07a5b?q=80&w=2071&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    imageAlt: 'Farmer standing proudly in a resilient millet field, protected by insurance',
    tags: ['Insurance', 'Central', 'For Farmers'],
    impact: 'Securing livelihoods of millet farmers by mitigating risks, ensuring financial stability and encouraging continued cultivation.',
    link: '#',
  },
  {
    title: 'Millet Value Chain Development',
    description: 'Comprehensive support for startups and FPOs in millet processing, value addition, and effective marketing strategies.',
    imageUrl: 'https://images.unsplash.com/photo-1518475943484-a8a54a6549a1?q=80&w=2070&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    imageAlt: 'Diverse millet products on a market stall, showcasing innovation and growth for startups',
    tags: ['Training', 'Central', 'For Startups'],
    impact: 'Fostering entrepreneurship and innovation, creating new economic opportunities, and bringing diverse millet products to consumers.',
    link: '#',
  },
];

const filters = ["For Farmers", "For FPOs", "For Startups", "Central Scheme", "State Scheme"];


export default function GovernmentSchemesPage() {
  const router = useRouter();
  return (
    <div className="flex flex-col min-h-screen">
      <header className="p-4 flex items-center">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
              <span className="material-symbols-outlined">arrow_back</span>
              <span className="sr-only">Back</span>
          </Button>
          <h1 className="text-xl font-bold text-center flex-1 pr-10">Government Schemes</h1>
      </header>
      <main className="flex-1">
        <div className="px-4 py-3 bg-card">
            <div className="flex items-stretch gap-3">
                <div className="relative flex-grow">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground">search</span>
                    <Input placeholder="Search schemes by name..." className="pl-10 h-12" />
                </div>
                 <Button variant="outline" size="icon" className="h-12 w-12 flex-shrink-0">
                    <span className="material-symbols-outlined h-6 w-6">tune</span>
                </Button>
            </div>
        </div>
        <div className="flex gap-3 px-4 py-2 overflow-x-auto bg-card">
            {filters.map((filter, index) => (
                <Button key={filter} variant={index === 0 ? 'secondary': 'ghost'} className="h-9 shrink-0 px-4">
                    {filter}
                </Button>
            ))}
        </div>

        <div className="p-4 space-y-6">
            {governmentSchemes.map((scheme, index) => (
                <div key={index} className="flex flex-col gap-4 rounded-xl bg-card shadow-lg overflow-hidden">
                    <Image
                        alt={scheme.imageAlt}
                        className="aspect-video w-full object-cover"
                        src={scheme.imageUrl}
                        width={600}
                        height={338}
                    />
                    <div className="p-4 flex flex-col gap-3">
                        <h2 className="text-xl font-bold">{scheme.title}</h2>
                        <p className="text-muted-foreground">{scheme.description}</p>
                        <div className="flex flex-wrap items-center gap-2">
                            {scheme.tags.map(tag => (
                                <div key={tag} className="flex items-center gap-1 rounded-full bg-accent/20 px-2 py-1 text-xs font-medium text-foreground">
                                    <span>{tag}</span>
                                </div>
                            ))}
                        </div>
                        <div className="mt-2 pt-3 border-t">
                            <h3 className="font-semibold">Impact:</h3>
                            <p className="text-sm text-foreground/80">{scheme.impact}</p>
                        </div>
                        <Button className="w-full mt-2 h-12 text-base" asChild>
                           <Link href={scheme.link}>
                             <span>Learn More</span>
                             <span className="material-symbols-outlined text-xl">arrow_forward</span>
                           </Link>
                        </Button>
                    </div>
                </div>
            ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}
