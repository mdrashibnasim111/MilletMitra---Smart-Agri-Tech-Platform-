
'use client';

import Link from 'next/link';
import {
  Languages,
  LayoutDashboard,
  LogOut,
  Menu,
  ShoppingCart,
  UserCircle,
  MessageSquareHeart,
} from 'lucide-react';
import { useState } from 'react';

import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Sheet, SheetContent, SheetTrigger } from '@/components/ui/sheet';
import { Logo } from '../icons';
import { useUser, useFirestore, useDoc, useMemoFirebase, useAuth } from '@/firebase';
import { doc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { Avatar, AvatarImage, AvatarFallback } from '@/components/ui/avatar';
import { Skeleton } from '@/components/ui/skeleton';
import { useRouter, usePathname } from 'next/navigation';
import { ThemeToggle } from '../theme-toggle';
import { useLanguage } from '@/context/language-context';
import { useCart } from '@/context/cart-context';
import { Badge } from '@/components/ui/badge';

function UserNav() {
  const auth = useAuth();
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  const userDocRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, 'users', user.uid);
  }, [user, firestore]);

  const { data: userProfile, isLoading: isProfileLoading } = useDoc(userDocRef);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/');
    } catch (error) {
      console.error("Error signing out: ", error);
    }
  };

  const getDashboardHref = () => {
    if (!userProfile || !userProfile.role) {
      return "/login";
    }
    const role = userProfile.role as string;
    const roleToPath: Record<string, string> = {
      'admin': '/dashboard',
      'farmer_shg': '/home/farmer',
      'fpo': '/dashboard/fpo',
      'processor_startup': '/home/processor',
      'consumer': '/home/consumer'
    };
    return roleToPath[role] || '/home';
  }


  if (isUserLoading || (user && isProfileLoading)) {
    return <Skeleton className="h-10 w-10 rounded-full" />;
  }
  
  if (user && userProfile) {
    return (
       <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            variant="outline"
            size="icon"
            className="overflow-hidden rounded-full"
          >
            <Avatar>
              <AvatarImage src={user.photoURL || `https://picsum.photos/seed/${user.uid}/40/40`} alt={userProfile.name} />
              <AvatarFallback>{userProfile.name?.[0]?.toUpperCase()}</AvatarFallback>
            </Avatar>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end">
          <DropdownMenuLabel>{userProfile.name}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href={getDashboardHref()}>
                <LayoutDashboard className="mr-2 h-4 w-4" />
                Dashboard
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem>
            <UserCircle className="mr-2 h-4 w-4" />
            Profile
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  }

  return (
    <Button asChild>
      <Link href="/?step=1">
        Sign Up
      </Link>
    </Button>
  )
}

export function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { user, isUserLoading } = useUser();
  const pathname = usePathname();
  const { languages, setLanguage } = useLanguage();
  const { cart } = useCart();
  const router = useRouter();


  // Determine if the header should be shown at all.
  const noHeaderPaths = ['/', '/login', '/forgot-password', '/join-farmer', '/welcome'];
  const showHeader = (user || !noHeaderPaths.includes(pathname)) && !isUserLoading;
  
  if (!showHeader) {
    return null;
  }


  const navLinks = [
    { href: '/home', label: 'Home', guest: true },
    { href: '/products', label: 'Products', guest: true },
    { href: '/translator', label: 'Translator', guest: true },
    { href: '/dashboard', label: 'Dashboard', guest: false },
  ];

  // Show dashboard link only if user is logged in. Products should be visible to guests.
  const filteredNavLinks = navLinks.filter(link => user ? true : link.guest);


  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center">
        <Sheet open={isMobileMenuOpen} onOpenChange={setIsMobileMenuOpen}>
          <SheetTrigger asChild className="md:hidden mr-4">
            <Button variant="ghost" size="icon">
              <Menu className="h-5 w-5" />
              <span className="sr-only">Open menu</span>
            </Button>
          </SheetTrigger>
          <SheetContent side="left">
            <div className="flex flex-col h-full">
              <div className="flex items-center justify-between border-b pb-4">
                <Link href="/" className="flex items-center space-x-2" onClick={() => setIsMobileMenuOpen(false)}>
                  <Logo className="h-6 w-6 text-primary" />
                  <span className="font-bold font-headline">Shree Anna Connect</span>
                </Link>
              </div>
              <nav className="flex-1 mt-6">
                <ul className="space-y-4">
                  {filteredNavLinks.map(({ href, label }) => (
                      <li key={label}>
                        <Link
                          href={href}
                          className="text-lg font-medium transition-colors hover:text-primary"
                          onClick={() => setIsMobileMenuOpen(false)}
                        >
                          {label}
                        </Link>
                      </li>
                  ))}
                </ul>
              </nav>
            </div>
          </SheetContent>
        </Sheet>
        <div className="mr-4 hidden md:flex">
          <Link href="/home" className="mr-6 flex items-center space-x-2">
            <Logo className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline inline-block">Shree Anna Connect</span>
          </Link>
          <nav className="flex items-center space-x-6 text-sm font-medium">
            {filteredNavLinks.map(({ href, label }) => (
                <Link
                  key={label}
                  href={href}
                  className="transition-colors hover:text-foreground/80 text-foreground/60"
                >
                  {label}
                </Link>
            ))}
          </nav>
        </div>
        <Link href="/home" className="md:hidden flex items-center space-x-2">
            <Logo className="h-6 w-6 text-primary" />
            <span className="font-bold font-headline inline-block">Shree Anna Connect</span>
        </Link>

        <div className="flex flex-1 items-center justify-end space-x-2">
          <ThemeToggle />
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon">
                <Languages className="h-5 w-5" />
                <span className="sr-only">Change language</span>
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              {languages.map((lang) => (
                <DropdownMenuItem key={lang.id} onClick={() => setLanguage(lang.id)}>
                  {lang.name}
                </DropdownMenuItem>
              ))}
            </DropdownMenuContent>
          </DropdownMenu>

          <Button variant="ghost" size="icon" asChild>
            <Link href="/checkout" className="relative">
              <ShoppingCart className="h-5 w-5" />
               {cart.length > 0 && (
                <Badge variant="destructive" className="absolute -top-2 -right-2 h-5 w-5 justify-center p-0">{cart.reduce((acc, item) => acc + item.quantity, 0)}</Badge>
              )}
              <span className="sr-only">Shopping Cart</span>
            </Link>

          </Button>

          <UserNav />

        </div>
      </div>
    </header>
  );
}
