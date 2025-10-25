
'use client';

import { useState, useEffect, useMemo } from 'react';
import { Footer } from '@/components/layout/footer';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { useRouter } from 'next/navigation';
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuCheckboxItem,
} from '@/components/ui/dropdown-menu';
import { getSchemes, type Scheme } from '@/ai/flows/get-schemes-flow';
import { useToast } from '@/hooks/use-toast';
import { Skeleton } from '@/components/ui/skeleton';
import { SchemeDialog } from './scheme-dialog';

const availableFilters = ["For Farmers", "For FPOs", "For Startups", "Central", "State Scheme"];

function SchemeSkeleton() {
    return (
        <div className="flex flex-col gap-4 rounded-xl bg-card shadow-lg overflow-hidden p-4">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
            <div className="flex flex-wrap items-center gap-2">
                <Skeleton className="h-6 w-20 rounded-full" />
                <Skeleton className="h-6 w-24 rounded-full" />
            </div>
            <div className="mt-2 pt-3 border-t">
                <Skeleton className="h-5 w-1/4 mb-2" />
                <Skeleton className="h-4 w-full" />
                <Skeleton className="h-4 w-4/5" />
            </div>
            <Skeleton className="w-full mt-2 h-12" />
        </div>
    );
}


export default function GovernmentSchemesPage() {
  const router = useRouter();
  const { toast } = useToast();
  
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedFilters, setSelectedFilters] = useState<Record<string, boolean>>({
    "For Farmers": true,
  });

  const [selectedScheme, setSelectedScheme] = useState<Scheme | null>(null);
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const activeFilters = useMemo(() => {
    return Object.keys(selectedFilters).filter(key => selectedFilters[key]);
  }, [selectedFilters]);

  useEffect(() => {
    const fetchSchemes = async () => {
        setIsLoading(true);
        try {
            const result = await getSchemes({
                filters: activeFilters,
                searchTerm: searchTerm,
            });
            setSchemes(result.schemes);
        } catch (error) {
            console.error("Failed to fetch schemes:", error);
            toast({
                variant: 'destructive',
                title: 'Error Fetching Schemes',
                description: 'Could not load recommendations from the AI. Please try again later.',
            });
        } finally {
            setIsLoading(false);
        }
    };
    
    const handler = setTimeout(() => {
        fetchSchemes();
    }, 500);

    return () => {
        clearTimeout(handler);
    };

  }, [activeFilters, searchTerm, toast]);


  const handleFilterChange = (filter: string) => {
    setSelectedFilters(prev => ({
      ...prev,
      [filter]: !prev[filter],
    }));
  };

  const handleLearnMore = (scheme: Scheme) => {
    setSelectedScheme(scheme);
    setIsDialogOpen(true);
  };

  return (
    <>
    <div className="flex flex-col min-h-screen">
      <header className="p-4 flex items-center">
          <Button variant="ghost" size="icon" onClick={() => router.back()}>
              <span className="material-symbols-outlined">arrow_back</span>
              <span className="sr-only">Back</span>
          </Button>
          <h1 className="text-xl font-bold text-center flex-1 pr-10">Government Schemes</h1>
      </header>
      <main className="flex-1">
        <div className="px-4 py-3 bg-card sticky top-0 z-10 border-b">
            <div className="flex items-stretch gap-3">
                <div className="relative flex-grow">
                    <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground">search</span>
                    <Input 
                        placeholder="Search schemes by name..." 
                        className="pl-10 h-12"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                        <Button variant="outline" size="icon" className="h-12 w-12 flex-shrink-0">
                            <span className="material-symbols-outlined h-6 w-6">tune</span>
                        </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-56">
                        <DropdownMenuLabel>Filter Schemes</DropdownMenuLabel>
                        <DropdownMenuSeparator />
                        {availableFilters.map((filter) => (
                           <DropdownMenuCheckboxItem
                            key={filter}
                            checked={selectedFilters[filter] || false}
                            onCheckedChange={() => handleFilterChange(filter)}
                           >
                            {filter}
                           </DropdownMenuCheckboxItem>
                        ))}
                    </DropdownMenuContent>
                </DropdownMenu>
            </div>
        </div>

        <div className="p-4 space-y-6">
            {isLoading ? (
                 Array.from({ length: 3 }).map((_, index) => <SchemeSkeleton key={index} />)
            ) : schemes.length > 0 ? (
                schemes.map((scheme, index) => (
                    <div key={index} className="flex flex-col gap-4 rounded-xl bg-card shadow-lg overflow-hidden">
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
                            <Button className="w-full mt-2 h-12 text-base" onClick={() => handleLearnMore(scheme)}>
                               <span>Learn More</span>
                               <span className="material-symbols-outlined text-xl">arrow_forward</span>
                            </Button>
                        </div>
                    </div>
                ))
            ) : (
                <div className="text-center py-16">
                    <p className="text-muted-foreground">No schemes found for the selected criteria.</p>
                </div>
            )}
        </div>
      </main>
      <Footer />
    </div>
    <SchemeDialog
        isOpen={isDialogOpen}
        onOpenChange={setIsDialogOpen}
        scheme={selectedScheme}
    />
    </>
  );
}
