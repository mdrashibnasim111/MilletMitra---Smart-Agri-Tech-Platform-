
'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  BarChart,
  Home,
  Package,
  PanelLeft,
  ShoppingCart,
  Users,
} from 'lucide-react';

import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  useSidebar,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/icons';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { TooltipProvider } from '@/components/ui/tooltip';
import { withAuth } from '@/components/withAuth';

const navItems = [
  { href: '/dashboard', label: 'Overview', icon: BarChart },
  { href: '/dashboard/orders', label: 'Orders', icon: ShoppingCart },
  { href: '/dashboard/products', label: 'Products', icon: Package },
  { href: '/dashboard/users', label: 'Users', icon: Users },
];

function DashboardSidebar() {
  const pathname = usePathname();
  const { open } = useSidebar();
  return (
    <Sidebar>
      <SidebarHeader>
        <div
          className={`flex items-center gap-2 ${
            open ? 'justify-between' : 'justify-center'
          }`}
        >
          <div className="flex items-center gap-2">
            <Logo
              className={`transition-all duration-300 ${
                open ? 'h-6 w-6' : 'h-8 w-8'
              }`}
            />
            {open && (
              <span className="font-bold font-headline text-lg">
                Dashboard
              </span>
            )}
          </div>
          <SidebarTrigger />
        </div>
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.label}>
              <Link href={item.href}>
                <SidebarMenuButton
                  isActive={pathname === item.href}
                  tooltip={item.label}
                >
                  <item.icon />
                  <span>{item.label}</span>
                </SidebarMenuButton>
              </Link>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
    </Sidebar>
  );
}

function DashboardHeader() {
  const { isMobile, toggleSidebar } = useSidebar();
  return (
    <header className="sticky top-0 z-30 flex h-14 items-center gap-4 border-b bg-background px-4 sm:static sm:h-auto sm:border-0 sm:bg-transparent sm:px-6">
      {isMobile && (
        <Button variant="ghost" size="icon" onClick={toggleSidebar}>
          <PanelLeft />
          <span className="sr-only">Toggle Menu</span>
        </Button>
      )}
      <div className="ml-auto flex items-center gap-2">
        <Button variant="outline" size="icon" asChild>
          <Link href="/">
            <Home className="h-4 w-4" />
            <span className="sr-only">Back to site</span>
          </Link>
        </Button>
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="outline" size="icon" className="overflow-hidden rounded-full">
              <Avatar>
                <AvatarImage src="https://picsum.photos/seed/admin/40/40" alt="Admin"/>
                <AvatarFallback>A</AvatarFallback>
              </Avatar>
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuLabel>Admin</DropdownMenuLabel>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Settings</DropdownMenuItem>
            <DropdownMenuItem>Support</DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuItem>Logout</DropdownMenuItem>
          </DropdownMenuContent>
        </DropdownMenu>
      </div>
    </header>
  );
}

function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SidebarProvider>
      <TooltipProvider>
        <div className="flex min-h-screen w-full flex-col bg-muted/40">
          <DashboardSidebar />
          <SidebarInset>
            <div className="flex flex-col sm:gap-4 sm:py-4">
              <DashboardHeader />
              <main className="flex-1 p-4 sm:px-6 sm:py-0">{children}</main>
            </div>
          </SidebarInset>
        </div>
      </TooltipProvider>
    </SidebarProvider>
  );
}


export default withAuth(DashboardLayout, ['admin']);
