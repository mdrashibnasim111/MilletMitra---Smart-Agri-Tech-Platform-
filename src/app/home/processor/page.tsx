
'use client';

import { withAuth } from '@/components/withAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Search, Package, ShoppingCart, Factory } from 'lucide-react';
import Link from 'next/link';
import { Input } from '@/components/ui/input';

function ProcessorHomePage() {
  return (
    <div className="container mx-auto py-8 md:py-12">
      <div className="flex flex-col items-center text-center mb-8">
          <Factory className="w-16 h-16 text-primary mb-4" />
          <h1 className="text-3xl font-bold font-headline">Processor & Startup Hub</h1>
          <p className="text-muted-foreground max-w-2xl">Your one-stop platform to source raw materials, manage inventory, and sell value-added millet products.</p>
      </div>

      <div className="max-w-xl mx-auto mb-12">
        <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
            <Input placeholder="Search for raw millets (e.g., Organic Bajra)" className="pl-10 h-12 text-lg" />
        </div>
        <div className="text-center mt-2">
            <Button>
                Search for Raw Materials
            </Button>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">
              value-added products listed
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Raw Material Orders</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">
              pending deliveries
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Finished Good Sales</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹42,120</div>
            <p className="text-xs text-muted-foreground">
              +5% from last month
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="mt-8">
            <h2 className="text-2xl font-bold font-headline mb-4 text-center">Quick Actions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-w-4xl mx-auto">
                <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/dashboard/products" className="block p-6 text-center">
                        <h3 className="font-semibold">Manage Value-Added Products</h3>
                        <p className="text-sm text-muted-foreground">Add, edit, and track your processed goods.</p>
                    </Link>
                </Card>
                <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="#" className="block p-6 text-center">
                        <h3 className="font-semibold">Source Raw Millets</h3>
                        <p className="text-sm text-muted-foreground">Find and procure from certified FPOs.</p>
                    </Link>
                </Card>
                 <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/dashboard/processor" className="block p-6 text-center">
                        <h3 className="font-semibold">Go to Main Dashboard</h3>
                        <p className="text-sm text-muted-foreground">View analytics and full operational data.</p>
                    </Link>
                </Card>
            </div>
        </div>
    </div>
  );
}

export default withAuth(ProcessorHomePage, ['processor_startup']);

    