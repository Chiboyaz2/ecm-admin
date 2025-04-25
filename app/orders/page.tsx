"use client";

import { useState } from "react";
import DashboardLayout from "@/components/layouts/dashboard-layout";
import { DataTable } from "@/components/dashboard/data-table";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { orders } from "@/lib/data";
import { formatCurrency, formatDateTime } from "@/lib/utils";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Separator } from "@/components/ui/separator";
import { Eye, Printer, ExternalLink, Package, Truck, CheckCircle, Clock, AlertTriangle, XCircle } from "lucide-react";

export default function OrdersPage() {
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [orderDialogOpen, setOrderDialogOpen] = useState(false);

  const filterOrdersByStatus = (status) => {
    if (status === "all") return orders;
    return orders.filter(order => order.status === status);
  }

  const orderColumns = [
    {
      key: "id",
      title: "Order ID",
      render: (order) => <span className="font-medium">{order.id}</span>,
    },
    {
      key: "customer",
      title: "Customer",
      render: (order) => (
        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8">
            <AvatarImage src={order.customer.avatar} alt={order.customer.name} />
            <AvatarFallback>{order.customer.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <span>{order.customer.name}</span>
        </div>
      ),
    },
    {
      key: "products",
      title: "Items",
      render: (order) => <span>{order.products.length} item(s)</span>,
    },
    {
      key: "total",
      title: "Total",
      render: (order) => <span className="font-medium">{formatCurrency(order.total)}</span>,
    },
    {
      key: "paymentMethod",
      title: "Payment",
      render: (order) => <span>{order.paymentMethod}</span>,
    },
    {
      key: "status",
      title: "Status",
      render: (order) => <StatusBadge status={order.status} />,
    },
    {
      key: "createdAt",
      title: "Date",
      render: (order) => <span>{formatDateTime(order.createdAt)}</span>,
    },
  ];

  const handleViewOrder = (order) => {
    setSelectedOrder(order);
    setOrderDialogOpen(true);
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'pending':
        return <Clock className="h-5 w-5 text-amber-500" />;
      case 'processing':
        return <Package className="h-5 w-5 text-purple-500" />;
      case 'shipped':
        return <Truck className="h-5 w-5 text-blue-500" />;
      case 'delivered':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'cancelled':
        return <XCircle className="h-5 w-5 text-red-500" />;
      default:
        return <AlertTriangle className="h-5 w-5 text-gray-500" />;
    }
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h1 className="text-3xl font-bold tracking-tight">Orders</h1>
          <div className="flex items-center gap-2">
            <Button variant="outline">
              <Printer className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Order Management</CardTitle>
                <CardDescription>
                  View and manage all customer orders
                </CardDescription>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <Tabs defaultValue="all" className="w-full">
              <div className="px-6">
                <TabsList className="grid grid-cols-5 w-full max-w-md">
                  <TabsTrigger value="all">All</TabsTrigger>
                  <TabsTrigger value="pending">Pending</TabsTrigger>
                  <TabsTrigger value="processing">Processing</TabsTrigger>
                  <TabsTrigger value="shipped">Shipped</TabsTrigger>
                  <TabsTrigger value="delivered">Delivered</TabsTrigger>
                </TabsList>
              </div>

              <TabsContent value="all" className="pt-3">
                <DataTable 
                  data={filterOrdersByStatus("all")} 
                  columns={orderColumns}
                  onRowClick={handleViewOrder}
                  actions={[
                    { label: "View Details", onClick: handleViewOrder },
                    { label: "Update Status", onClick: () => {} },
                    { label: "Contact Customer", onClick: () => {} },
                  ]}
                />
              </TabsContent>
              
              <TabsContent value="pending" className="pt-3">
                <DataTable 
                  data={filterOrdersByStatus("pending")} 
                  columns={orderColumns}
                  onRowClick={handleViewOrder}
                  actions={[
                    { label: "View Details", onClick: handleViewOrder },
                    { label: "Update Status", onClick: () => {} },
                    { label: "Contact Customer", onClick: () => {} },
                  ]}
                />
              </TabsContent>
              
              <TabsContent value="processing" className="pt-3">
                <DataTable 
                  data={filterOrdersByStatus("processing")} 
                  columns={orderColumns}
                  onRowClick={handleViewOrder}
                  actions={[
                    { label: "View Details", onClick: handleViewOrder },
                    { label: "Update Status", onClick: () => {} },
                    { label: "Contact Customer", onClick: () => {} },
                  ]}
                />
              </TabsContent>
              
              <TabsContent value="shipped" className="pt-3">
                <DataTable 
                  data={filterOrdersByStatus("shipped")} 
                  columns={orderColumns}
                  onRowClick={handleViewOrder}
                  actions={[
                    { label: "View Details", onClick: handleViewOrder },
                    { label: "Update Status", onClick: () => {} },
                    { label: "Contact Customer", onClick: () => {} },
                  ]}
                />
              </TabsContent>
              
              <TabsContent value="delivered" className="pt-3">
                <DataTable 
                  data={filterOrdersByStatus("delivered")} 
                  columns={orderColumns}
                  onRowClick={handleViewOrder}
                  actions={[
                    { label: "View Details", onClick: handleViewOrder },
                    { label: "Update Status", onClick: () => {} },
                    { label: "Contact Customer", onClick: () => {} },
                  ]}
                />
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      </div>

      {/* Order Detail Dialog */}
      {selectedOrder && (
        <Dialog open={orderDialogOpen} onOpenChange={setOrderDialogOpen}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle className="flex items-center justify-between">
                <span>Order Details - {selectedOrder.id}</span>
                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Printer className="h-4 w-4 mr-2" />
                    Print
                  </Button>
                  <StatusBadge status={selectedOrder.status} />
                </div>
              </DialogTitle>
            </DialogHeader>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
              {/* Order Information */}
              <Card className="md:col-span-2">
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Order Summary</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-6">
                    {/* Status Timeline */}
                    <div className="flex items-center justify-between py-2">
                      <div className="flex flex-col items-center">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center ${selectedOrder.status === 'pending' || selectedOrder.status === 'processing' || selectedOrder.status === 'shipped' || selectedOrder.status === 'delivered' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
                          <Clock className="h-4 w-4" />
                        </div>
                        <span className="text-xs mt-1">Pending</span>
                      </div>
                      <div className="h-px w-full bg-gray-200 flex-1 mx-1"></div>
                      <div className="flex flex-col items-center">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center ${selectedOrder.status === 'processing' || selectedOrder.status === 'shipped' || selectedOrder.status === 'delivered' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
                          <Package className="h-4 w-4" />
                        </div>
                        <span className="text-xs mt-1">Processing</span>
                      </div>
                      <div className="h-px w-full bg-gray-200 flex-1 mx-1"></div>
                      <div className="flex flex-col items-center">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center ${selectedOrder.status === 'shipped' || selectedOrder.status === 'delivered' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
                          <Truck className="h-4 w-4" />
                        </div>
                        <span className="text-xs mt-1">Shipped</span>
                      </div>
                      <div className="h-px w-full bg-gray-200 flex-1 mx-1"></div>
                      <div className="flex flex-col items-center">
                        <div className={`h-8 w-8 rounded-full flex items-center justify-center ${selectedOrder.status === 'delivered' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-400'}`}>
                          <CheckCircle className="h-4 w-4" />
                        </div>
                        <span className="text-xs mt-1">Delivered</span>
                      </div>
                    </div>

                    {/* Order Items */}
                    <div>
                      <h3 className="text-sm font-medium mb-2">Items</h3>
                      <div className="border rounded-md">
                        {selectedOrder.products.map((item, index) => (
                          <div key={index} className="flex items-center p-3 border-b last:border-b-0">
                            <div className="h-12 w-12 bg-muted rounded-md mr-3 overflow-hidden">
                              <img
                                src={item.product.images[0]}
                                alt={item.product.name}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="flex-1">
                              <div className="font-medium">{item.product.name}</div>
                              <div className="text-sm text-muted-foreground">
                                Qty: {item.quantity}
                              </div>
                            </div>
                            <div className="font-medium">
                              {formatCurrency(item.price * item.quantity)}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Order Details */}
                    <div className="flex flex-col sm:flex-row justify-between gap-4">
                      <div className="space-y-1">
                        <h3 className="text-sm font-medium">Payment Method</h3>
                        <p className="text-sm">{selectedOrder.paymentMethod}</p>
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-sm font-medium">Shipping Method</h3>
                        <p className="text-sm">{selectedOrder.shippingMethod}</p>
                      </div>
                      <div className="space-y-1">
                        <h3 className="text-sm font-medium">Order Date</h3>
                        <p className="text-sm">{formatDateTime(selectedOrder.createdAt)}</p>
                      </div>
                    </div>

                    {/* Order Total */}
                    <div>
                      <Separator className="my-3" />
                      <div className="flex justify-between py-1">
                        <span className="text-sm">Subtotal</span>
                        <span>{formatCurrency(selectedOrder.total - 9.99)}</span>
                      </div>
                      <div className="flex justify-between py-1">
                        <span className="text-sm">Shipping</span>
                        <span>{formatCurrency(9.99)}</span>
                      </div>
                      <Separator className="my-2" />
                      <div className="flex justify-between py-1">
                        <span className="font-medium">Total</span>
                        <span className="font-medium">{formatCurrency(selectedOrder.total)}</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Customer Information */}
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-lg">Customer</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    <div className="flex items-center gap-3 pb-3 border-b">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={selectedOrder.customer.avatar} alt={selectedOrder.customer.name} />
                        <AvatarFallback>{selectedOrder.customer.name.charAt(0)}</AvatarFallback>
                      </Avatar>
                      <div>
                        <div className="font-medium">{selectedOrder.customer.name}</div>
                        <div className="text-sm text-muted-foreground">{selectedOrder.customer.email}</div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <div>
                        <h3 className="text-sm font-medium mb-1">Shipping Address</h3>
                        <p className="text-sm">
                          {selectedOrder.shippingAddress.line1}<br />
                          {selectedOrder.shippingAddress.line2 && <>{selectedOrder.shippingAddress.line2}<br /></>}
                          {selectedOrder.shippingAddress.city}, {selectedOrder.shippingAddress.state} {selectedOrder.shippingAddress.postalCode}<br />
                          {selectedOrder.shippingAddress.country}
                        </p>
                      </div>

                      <div>
                        <h3 className="text-sm font-medium mb-1">Billing Address</h3>
                        <p className="text-sm">
                          {selectedOrder.billingAddress.line1}<br />
                          {selectedOrder.billingAddress.line2 && <>{selectedOrder.billingAddress.line2}<br /></>}
                          {selectedOrder.billingAddress.city}, {selectedOrder.billingAddress.state} {selectedOrder.billingAddress.postalCode}<br />
                          {selectedOrder.billingAddress.country}
                        </p>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-sm font-medium mb-1">Customer History</h3>
                      <p className="text-sm">
                        Total Orders: {selectedOrder.customer.orders.length}<br />
                        Total Spent: {formatCurrency(selectedOrder.customer.totalSpent)}<br />
                        Customer Since: {formatDateTime(selectedOrder.customer.createdAt)}
                      </p>
                    </div>

                    <Button className="w-full" variant="outline">View Customer Profile</Button>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <Button variant="outline" onClick={() => setOrderDialogOpen(false)}>Close</Button>
              <Button>Update Order Status</Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </DashboardLayout>
  );
}