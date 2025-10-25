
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
import { type Scheme } from '@/ai/flows/get-schemes-flow';
import Link from 'next/link';

interface SchemeDialogProps {
  isOpen: boolean;
  onOpenChange: (open: boolean) => void;
  scheme: Scheme | null;
}

export function SchemeDialog({
  isOpen,
  onOpenChange,
  scheme,
}: SchemeDialogProps) {
  if (!scheme) return null;

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-xl max-h-[80vh] flex flex-col">
        <DialogHeader>
          <DialogTitle className="text-2xl">{scheme.title}</DialogTitle>
        </DialogHeader>
        <DialogDescription asChild>
            <div className="flex-grow overflow-y-auto pr-4 -mr-4 space-y-4 text-base text-foreground/90">
             {scheme.fullDescription.split('\n').map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
            ))}
            </div>
        </DialogDescription>
        <DialogFooter className="pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>Close</Button>
          <Button asChild>
            <Link href={scheme.link} target="_blank" rel="noopener noreferrer">
              Visit Official Site
              <span className="material-symbols-outlined ml-2 text-base">open_in_new</span>
            </Link>
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
