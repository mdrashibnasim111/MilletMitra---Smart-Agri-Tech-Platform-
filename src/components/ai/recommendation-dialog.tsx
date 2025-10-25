
'use client';

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { type Recommendation } from '@/ai/flows/get-recommendations-flow';
import Image from 'next/image';

interface RecommendationDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  recommendation: Recommendation | null;
}

export function RecommendationDialog({
  isOpen,
  onOpenChange,
  recommendation,
}: RecommendationDialogProps) {
  if (!recommendation) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-[425px]">
        <DialogHeader>
            <div className="relative w-full h-48 rounded-lg overflow-hidden mb-4">
                <Image 
                    src={recommendation.imageUrl} 
                    alt={recommendation.title} 
                    layout="fill"
                    objectFit="cover"
                    className="bg-muted"
                />
            </div>
          <DialogTitle>{recommendation.title}</DialogTitle>
          <DialogDescription className="text-left pt-2">
            {recommendation.fullDescription.split('\n').map((paragraph, index) => (
                <p key={index} className="mb-4">{paragraph}</p>
            ))}
          </DialogDescription>
        </DialogHeader>
        <DialogFooter>
          <Button onClick={() => onOpenChange(false)}>Close</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
