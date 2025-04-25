"use client";

import { useState } from "react";
import DashboardLayout from "@/components/layouts/dashboard-layout";
import { DataTable } from "@/components/dashboard/data-table";
import { customers } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { Badge } from "@/components/ui/badge";
import { UserRound, Mail, Phone, CalendarDays, DollarSign, Package, History, UserPlus } from "lucide-react";

export default function CustomersPage() {
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [customerDialogOpen, setCustomerDialogOpen] = useState(false);
  
  const customerColumns = [
    {
      key: "name",
      title: "Customer",
      render: (customer) => (
        <div className="flex items-center gap-2">
          <Avatar className="h-8 w-8">
            <AvatarImage src={customer.avatar} alt={customer.name} />
            <AvatarFallback>{customer.name.charAt(0)}</AvatarFallback>
          </Avatar>
          <span className="font-medium">{customer.name}</span>
        </div>
      ),
    },
    {
      key: "email",
      title: "Email",
      render: (customer) => <span>{customer.email}</span>,
    },
    {
      key: "phone",
      title: "Phone",
      render: (customer) => <span>{customer.phone || "—"}</span>,
    },
    {
      key: "orders",
      title: "Orders",
      render: (customer) => <span>{customer.orders.length}</span>,
    },
    {
      key: "totalSpent",
      title: "Total Spent",
      render: (customer) => <span className="font-medium">{formatCurrency(customer.totalSpent)}</span>,
    },
    {
      key: "createdAt",
      title: "Customer Since",
      render: (customer) => <span>{formatDate(customer.createdAt)}</span>,
    },
  ];

  const handleViewCustomer = (customer) => {
    setSelectedCustomer(customer);
    setCustomerDialogOpen(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h1 className="text-3xl font-bold tracking-tight">Customers</h1>
          <div className="flex items-center gap-2">
            <Button>
              <UserPlus className="h-4 w-4 mr-2" />
              Add Customer
            </Button>
          </div>
        </div>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Customer Database</CardTitle>
              </div>
            </div>
          </CardHeader>
          <CardContent className="p-0">
            <DataTable 
              data={customers} 
              columns={customerColumns}
              onRowClick={handleViewCustomer}
              actions={[
                { label: "View Profile", onClick: handleViewCustomer },
                { label: "Edit Details", onClick: () => {} },
                { label: "View Orders", onClick: () => {} },
              ]}
            />
          </CardContent>
        </Card>
      </div>

      {/* Customer Detail Dialog */}
      {selectedCustomer && (
        <Dialog open={customerDialogOpen} onOpenChange={setCustomerDialogOpen}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle className="text-xl">Customer Profile</DialogTitle>
            </DialogHeader>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
              {/* Customer Information */}
              <Card className="md:col-span-1">
                <CardContent className="pt-6">
                  <div className="flex flex-col items-center gap-3 mb-6">
                    <Avatar className="h-20 w-20">
                      <AvatarImage src={selectedCustomer.avatar} alt={selectedCustomer.name} />
                      <AvatarFallback className="text-xl">{selectedCustomer.name.charAt(0)}</AvatarFallback>
                    </Avatar>
                    <div className="text-center">
                      <div className="font-semibold text-lg">{selectedCustomer.name}</div>
                      <div className="text-muted-foreground text-sm">Customer since {formatDate(selectedCustomer.createdAt)}</div>
                    </div>
                    <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                      Active Customer
                    </Badge>
                  </div>

                  <div className="space-y-4">
                    <div className="flex items-center gap-2">
                      <Mail className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedCustomer.email}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Phone className="h-4 w-4 text-muted-foreground" />
                      <span>{selectedCustomer.phone || "No phone number"}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <CalendarDays className="h-4 w-4 text-muted-foreground" />
                      <span>Member for {Math.floor((new Date() - new Date(selectedCustomer.createdAt)) / (1000 * 60 * 60 * 24 * 30))} months</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span>Total spent: {formatCurrency(selectedCustomer.totalSpent)}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Package className="h-4 w-4 text-muted-foreground" />
                      <span>Total orders: {selectedCustomer.orders.length}</span>
                    </div>
                  </div>

                  <div className="mt-6 space-y-2">
                    <Button className="w-full" variant="outline">
                      <Mail className="h-4 w-4 mr-2" />
                      Send Email
                    </Button>
                    <Button className="w-full" variant="outline">
                      <UserRound className="h-4 w-4 mr-2" />
                      Edit Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>

              {/* Customer Details Tabs */}
              <div className="md:col-span-2">
                <Tabs defaultValue="orders">
                  <TabsList className="grid grid-cols-3 w-full">
                    <TabsTrigger value="orders">Orders</TabsTrigger>
                    <TabsTrigger value="addresses">Addresses</TabsTrigger>
                    <TabsTrigger value="activity">Activity</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="orders" className="pt-4">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg">Order History</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {selectedCustomer.orders.length === 0 ? (
                          <div className="text-center py-6">
                            <History className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                            <h3 className="font-medium text-lg">No Orders Yet</h3>
                            <p className="text-muted-foreground">This customer hasn't placed any orders.</p>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            {selectedCustomer.orders.map((order) => (
                              <div key={order.id} className="flex items-center justify-between p-3 border rounded-md">
                                <div>
                                  <div className="font-medium">{order.id}</div>
                                  <div className="text-sm text-muted-foreground">{formatDate(order.createdAt)}</div>
                                </div>
                                <div className="text-right">
                                  <div className="font-medium">{formatCurrency(order.total)}</div>
                                  <StatusBadge status={order.status} />
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>
                  
                  <TabsContent value="addresses" className="pt-4">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg">Saved Addresses</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid gap-4 sm:grid-cols-2">
                          {selectedCustomer.addresses.map((address, index) => (
                            <div key={index} className="border rounded-md p-3">
                              <div className="flex items-center justify-between mb-2">
                                <div className="font-medium">Address {index + 1}</div>
                                <Badge variant="outline" className="text-xs">
                                  {index === 0 ? 'Primary' : 'Secondary'}
                                </Badge>
                              </div>
                              <div className="text-sm">
                                {address.line1}<br />
                                {address.line2 && <>{address.line2}<br /></>}
                                {address.city}, {address.state} {address.postalCode}<br />
                                {address.country}
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  
                  <TabsContent value="activity" className="pt-4">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg">Recent Activity</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-3">
                          {selectedCustomer.orders.slice(0, 3).map((order, index) => (
                            <div key={index} className="flex items-start gap-3 pb-3 border-b last:border-b-0 last:pb-0">
                              <div className="h-8 w-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-700">
                                <Package className="h-4 w-4" />
                              </div>
                              <div>
                                <div className="font-medium">Placed order #{order.id}</div>
                                <div className="text-sm text-muted-foreground">{formatDate(order.createdAt)}</div>
                              </div>
                            </div>
                          ))}
                          
                          <div className="flex items-start gap-3 pb-3 border-b">
                            <div className="h-8 w-8 rounded-full bg-green-100 flex items-center justify-center text-green-700">
                              <UserRound className="h-4 w-4" />
                            </div>
                            <div>
                              <div className="font-medium">Customer created account</div>
                              <div className="text-sm text-muted-foreground">{formatDate(selectedCustomer.createdAt)}</div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <Button variant="outline" onClick={() => setCustomerDialogOpen(false)}>Close</Button>
            </div>
          </DialogContent>
        </Dialog>
      )}
    </DashboardLayout>
  );
}