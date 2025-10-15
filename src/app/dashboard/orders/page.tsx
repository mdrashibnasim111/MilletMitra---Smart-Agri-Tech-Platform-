import {
    Copy,
    MoreVertical,
    Truck,
  } from 'lucide-react'
  
  import { Badge } from '@/components/ui/badge'
  import { Button } from '@/components/ui/button'
  import {
    Card,
    CardContent,
    CardDescription,
    CardFooter,
    CardHeader,
    CardTitle,
  } from '@/components/ui/card'
  import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
  } from '@/components/ui/dropdown-menu'
  import { Progress } from '@/components/ui/progress'
  import { Separator } from '@/components/ui/separator'
  import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
  } from '@/components/ui/table'
  import { orders } from '@/lib/data'
  
  export default function DashboardOrdersPage() {
    return (
      <main className="grid flex-1 items-start gap-4 p-4 sm:px-6 sm:py-0 md:gap-8">
        <Card>
          <CardHeader className="px-7">
            <CardTitle>Orders</CardTitle>
            <CardDescription>Recent orders from your store.</CardDescription>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Customer</TableHead>
                  <TableHead className="hidden sm:table-cell">Status</TableHead>
                  <TableHead className="hidden sm:table-cell">Date</TableHead>
                  <TableHead className="text-right">Amount</TableHead>
                  <TableHead className="hidden md:table-cell">
                    Tracking
                  </TableHead>
                  <TableHead>
                    <span className="sr-only">Actions</span>
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {orders.map((order) => {
                  const getStatusBadge = (status: string) => {
                    switch (status) {
                      case 'Delivered':
                        return <Badge className="text-xs" variant="secondary">Delivered</Badge>;
                      case 'Shipped':
                        return <Badge className="text-xs" variant="outline">Shipped</Badge>;
                      case 'Processing':
                        return <Badge className="text-xs" variant="default">Processing</Badge>;
                      default:
                        return <Badge className="text-xs" variant="destructive">Pending</Badge>;
                    }
                  }
  
                  const getProgressValue = (status: string) => {
                    if (status === 'Delivered') return 100;
                    if (status === 'Shipped') return 66;
                    if (status === 'Processing') return 33;
                    return 0;
                  }
  
                  return (
                    <TableRow key={order.id}>
                      <TableCell>
                        <div className="font-medium">{order.customer}</div>
                        <div className="hidden text-sm text-muted-foreground md:inline">
                          {order.id}
                        </div>
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        {getStatusBadge(order.status)}
                      </TableCell>
                      <TableCell className="hidden sm:table-cell">
                        {new Date(order.date).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">₹{order.total.toFixed(2)}</TableCell>
                      <TableCell className="hidden md:table-cell">
                        <div className="flex items-center gap-2">
                           <Truck className="h-4 w-4 text-muted-foreground" />
                           <Progress value={getProgressValue(order.status)} aria-label={`${getProgressValue(order.status)}% complete`} />
                        </div>
                      </TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button aria-haspopup="true" size="icon" variant="ghost">
                              <MoreVertical className="h-4 w-4" />
                              <span className="sr-only">Toggle menu</span>
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Order Details</DropdownMenuItem>
                            <DropdownMenuItem>View Customer</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  );
                })}
              </TableBody>
            </Table>
          </CardContent>
          <CardFooter>
            <div className="text-xs text-muted-foreground">
              Showing <strong>1-{orders.length}</strong> of <strong>{orders.length}</strong> orders
            </div>
          </CardFooter>
        </Card>
      </main>
    )
  }
  