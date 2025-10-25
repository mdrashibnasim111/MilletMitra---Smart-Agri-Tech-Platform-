
'use client';

import React, { useState, useEffect } from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { getRecommendations, type Recommendation } from '@/ai/flows/get-recommendations-flow';
import { Skeleton } from '@/components/ui/skeleton';
import { Button } from '@/components/ui/button';
import { RecommendationDialog } from './recommendation-dialog';

function RecommendationCard({ recommendation }: { recommendation: Recommendation }) {
    const [isDialogOpen, setIsDialogOpen] = useState(false);
    return (
        <>
            <div className="flex flex-col items-stretch justify-start rounded-xl shadow-sm bg-card overflow-hidden h-full">
                <div 
                    className="w-full bg-center bg-no-repeat aspect-video bg-cover" 
                    aria-label={recommendation.title}
                    style={{ backgroundImage: `url("${recommendation.imageUrl}")` }}>
                </div>
                <div className="flex w-full min-w-0 grow flex-col items-stretch justify-between gap-2 p-4">
                    <div>
                        <p className="text-foreground text-lg font-bold leading-tight tracking-[-0.015em]">{recommendation.title}</p>
                        <p className="text-muted-foreground text-base font-normal leading-normal mt-1 line-clamp-3">{recommendation.description}</p>
                    </div>
                    <Button variant="link" className="p-0 h-auto justify-start mt-2" onClick={() => setIsDialogOpen(true)}>Read More</Button>
                </div>
            </div>
             <RecommendationDialog 
                isOpen={isDialogOpen} 
                onOpenChange={setIsDialogOpen}
                recommendation={recommendation}
            />
        </>
    );
}

function RecommendationSkeleton() {
    return (
        <div className="flex flex-col items-stretch justify-start rounded-xl shadow-sm bg-card overflow-hidden">
            <Skeleton className="w-full aspect-video" />
            <div className="flex w-full min-w-0 grow flex-col items-stretch justify-center gap-2 p-4">
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-full mt-1" />
                 <Skeleton className="h-4 w-2/3" />
            </div>
        </div>
    );
}


export function RecommendationCarousel() {
  const [emblaRef] = useEmblaCarousel({ loop: false, align: 'start' });
  const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    async function fetchRecommendations() {
      setIsLoading(true);
      try {
        // In a real app, you would pass relevant user context here.
        const result = await getRecommendations({ userContext: "A farmer who has recently purchased foxtail millet seeds and has shown interest in organic farming." });
        setRecommendations(result.recommendations);
      } catch (error) {
        console.error("Failed to get recommendations:", error);
        // Optionally set some default recommendations or show an error state
      } finally {
        setIsLoading(false);
      }
    }
    fetchRecommendations();
  }, []);

  return (
    <div className="relative w-full">
        <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex space-x-4 p-1">
                {isLoading ? (
                    Array.from({ length: 3 }).map((_, index) => (
                        <div key={index} className="flex-shrink-0 w-[85%]">
                            <RecommendationSkeleton />
                        </div>
                    ))
                ) : (
                    recommendations.map((rec, index) => (
                        <div key={index} className="flex-shrink-0 w-[85%]">
                            <RecommendationCard recommendation={rec} />
                        </div>
                    ))
                )}
            </div>
        </div>
    </div>
  );
}
