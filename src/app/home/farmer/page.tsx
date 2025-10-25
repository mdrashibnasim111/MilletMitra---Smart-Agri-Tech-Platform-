
'use client';

import { withAuth } from '@/components/withAuth';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { PlusCircle, Package, LineChart, Users } from 'lucide-react';
import Link from 'next/link';

function FarmerHomePage() {
  return (
    <div className="container mx-auto py-8 md:py-12">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-3xl font-bold font-headline">Farmer Hub</h1>
          <p className="text-muted-foreground">Manage your products and view your performance.</p>
        </div>
        <Button asChild>
            <Link href="/dashboard/products">
                <PlusCircle className="mr-2 h-4 w-4" /> Add New Product
            </Link>
        </Button>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">My Products</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">15</div>
            <p className="text-xs text-muted-foreground">
              active listings
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
            <LineChart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹25,350</div>
            <p className="text-xs text-muted-foreground">
              +18.2% from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Orders</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+42</div>
            <p className="text-xs text-muted-foreground">
              in the last 30 days
            </p>
          </CardContent>
        </Card>
      </div>

        <div className="mt-8">
            <h2 className="text-2xl font-bold font-headline mb-4">Quick Actions</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/dashboard/products" className="block p-6">
                        <h3 className="font-semibold">Manage Products</h3>
                        <p className="text-sm text-muted-foreground">View, edit, or delete your product listings.</p>
                    </Link>
                </Card>
                <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/dashboard/orders" className="block p-6">
                        <h3 className="font-semibold">View Orders</h3>
                        <p className="text-sm text-muted-foreground">Check the status of incoming orders.</p>
                    </Link>
                </Card>
                 <Card className="hover:bg-muted/50 transition-colors">
                    <Link href="/dashboard/farmer" className="block p-6">
                        <h3 className="font-semibold">Go to Dashboard</h3>
                        <p className="text-sm text-muted-foreground">Get a full overview of your performance.</p>
                    </Link>
                </Card>
            </div>
        </div>
    </div>
  );
}

export default withAuth(FarmerHomePage, ['farmer_shg']);

    