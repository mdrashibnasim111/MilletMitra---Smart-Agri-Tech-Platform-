
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from '@/components/ui/sheet';
import { useUser } from '@/firebase';

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const { user } = useUser();

  const navLinks = [
    { href: '/dashboard', label: 'Dashboard', icon: 'dashboard', guest: false },
    { href: '/products', label: 'Products', icon: 'storefront', guest: true },
    { href: '/schemes', label: 'Government Schemes', icon: 'account_balance', guest: true },
    { href: '/ai-suggestions', label: 'AI Suggestions', icon: 'auto_awesome', guest: true },
    { href: '/translator', label: 'Translator', icon: 'translate', guest: true },
  ];

  // Show dashboard link only if user is logged in. Products should be visible to guests.
  const filteredNavLinks = navLinks.filter(link => user ? true : link.guest);

  return (
    <div className="md:hidden">
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon">
            <span className="material-symbols-outlined">menu</span>
            <span className="sr-only">Open Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent side="left" className="pr-0">
          <SheetTitle className="sr-only">Mobile Navigation Menu</SheetTitle>
            <Link
                href="/home"
                className="flex items-center gap-2 mb-8"
                onClick={() => setOpen(false)}
            >
                <span className="font-bold self-center">MilletMitra</span>
            </Link>
            <div className="flex flex-col space-y-3">
                {filteredNavLinks.map((item) => (
                    <Link
                    key={item.label}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-4 text-lg font-medium transition-colors text-primary hover:text-primary/80"
                    >
                    <span className="material-symbols-outlined w-6 text-center text-primary">{item.icon}</span>
                    <span className="text-primary">{item.label}</span>
                    </Link>
                ))}
            </div>
        </SheetContent>
      </Sheet>
    </div>
  );
}
