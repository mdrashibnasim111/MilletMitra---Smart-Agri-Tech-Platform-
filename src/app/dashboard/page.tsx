
'use client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import { dashboardStats, salesData, productCategories } from '@/lib/data';
import { Bar, BarChart, CartesianGrid, Pie, PieChart, ResponsiveContainer, XAxis, YAxis } from 'recharts';

export default function DashboardPage() {
  return (
    <div className="flex flex-1 flex-col gap-4 md:gap-8">
      <div className="grid gap-4 md:grid-cols-2 md:gap-8 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Sales</CardTitle>
            <span className="material-symbols-outlined h-4 w-4 text-muted-foreground">attach_money</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">₹{dashboardStats.totalSales}</div>
            <p className="text-xs text-muted-foreground">
              {dashboardStats.salesChange} from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Orders</CardTitle>
            <span className="material-symbols-outlined h-4 w-4 text-muted-foreground">shopping_cart</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{dashboardStats.newOrders}</div>
            <p className="text-xs text-muted-foreground">
              {dashboardStats.ordersChange} from last month
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Top Product</CardTitle>
            <span className="material-symbols-outlined h-4 w-4 text-muted-foreground">package</span>
          </CardHeader>
          <CardContent>
            <div className="text-lg font-bold truncate">{dashboardStats.topProduct}</div>
            <p className="text-xs text-muted-foreground">This month's best-seller</p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">New Farmers</CardTitle>
            <span className="material-symbols-outlined h-4 w-4 text-muted-foreground">group</span>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">+{dashboardStats.farmerGrowth}</div>
            <p className="text-xs text-muted-foreground">
              {dashboardStats.farmerGrowthChange} this month
            </p>
          </CardContent>
        </Card>
      </div>
      <div className="grid gap-4 md:gap-8 lg:grid-cols-2 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Sales Overview</CardTitle>
            <CardDescription>
              Monthly sales data for the last 6 months.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                sales: {
                  label: 'Sales',
                  color: 'hsl(var(--primary))',
                },
              }}
              className="h-[300px] w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesData}>
                  <CartesianGrid vertical={false} />
                  <XAxis
                    dataKey="month"
                    tickLine={false}
                    axisLine={false}
                    tickMargin={8}
                  />
                  <YAxis tickLine={false} axisLine={false} tickMargin={8} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="sales" fill="var(--color-sales)" radius={4} />
                </BarChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Product Categories</CardTitle>
            <CardDescription>
              Distribution of products by main category.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer
              config={{
                value: {
                  label: 'Products',
                },
                'Finger Millet': { color: 'hsl(var(--chart-1))' },
                'Pearl Millet': { color: 'hsl(var(--chart-2))' },
                'Foxtail Millet': { color: 'hsl(var(--chart-3))' },
                Sorghum: { color: 'hsl(var(--chart-4))' },
                Other: { color: 'hsl(var(--chart-5))' },
              }}
              className="h-[300px] w-full"
            >
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <ChartTooltip content={<ChartTooltipContent nameKey="category" />} />
                  <Pie
                    data={productCategories}
                    dataKey="value"
                    nameKey="category"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    fill="hsl(var(--primary))"
                  />
                </PieChart>
              </ResponsiveContainer>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

    