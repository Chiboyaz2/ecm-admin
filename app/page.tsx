"use client";

import { useState } from "react";
import DashboardLayout from "@/components/layouts/dashboard-layout";
import { StatsCard } from "@/components/dashboard/stats-card";
import { ChartContainer } from "@/components/dashboard/chart-container";
import { DataTable } from "@/components/dashboard/data-table";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { PieChart } from "@/components/dashboard/pie-chart";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { dashboardStats, orders, products, timeSeriesData, productCategoryData, revenueByChannel } from "@/lib/data";
import { formatCurrency, formatDate, getRelativeTimeString } from "@/lib/utils";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { 
  DollarSign, 
  ShoppingBag, 
  Users, 
  Package,
  ArrowUpRight,
  AlertTriangle,
  Clock,
  Inbox
} from "lucide-react";

export default function Dashboard() {
  const [timeRange, setTimeRange] = useState("30 Days");
  
  // Calculate order counts by status 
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
      key: "total",
      title: "Amount",
      render: (order) => <span>{formatCurrency(order.total)}</span>,
    },
    {
      key: "status",
      title: "Status",
      render: (order) => <StatusBadge status={order.status} />,
    },
    {
      key: "createdAt",
      title: "Date",
      render: (order) => <span>{getRelativeTimeString(order.createdAt)}</span>,
    },
  ];

  const productColumns = [
    {
      key: "name",
      title: "Product",
      render: (product) => <span className="font-medium">{product.name}</span>,
    },
    {
      key: "price",
      title: "Price",
      render: (product) => <span>{formatCurrency(product.price)}</span>,
    },
    {
      key: "category",
      title: "Category",
      render: (product) => <Badge variant="outline" className="font-normal">{product.category}</Badge>,
    },
    {
      key: "inventory",
      title: "Stock",
      render: (product) => {
        if (product.inventory === 0) {
          return <Badge variant="destructive">Out of stock</Badge>;
        } else if (product.inventory < 10) {
          return <Badge variant="outline" className="bg-amber-100 text-amber-700 border-amber-200">Low: {product.inventory}</Badge>;
        }
        return <span>{product.inventory}</span>;
      },
    },
    {
      key: "status",
      title: "Status",
      render: (product) => <StatusBadge status={product.status} />,
    },
  ];

  const lowStockProducts = products.filter(product => product.inventory < 10);

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
        
        {/* Stats Cards */}
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard 
            title="Total Revenue" 
            value={formatCurrency(dashboardStats.revenue.monthly)} 
            icon={<DollarSign className="h-5 w-5" />}
            change={{ value: 12.5, trend: "up" }}
          />
          <StatsCard 
            title="Orders" 
            value={dashboardStats.orders.total} 
            icon={<ShoppingBag className="h-5 w-5" />}
            change={{ value: 8.2, trend: "up" }}
          />
          <StatsCard 
            title="Customers" 
            value={dashboardStats.customers.total} 
            icon={<Users className="h-5 w-5" />}
            change={{ value: 5.3, trend: "up" }}
          />
          <StatsCard 
            title="Products" 
            value={dashboardStats.products.total} 
            icon={<Package className="h-5 w-5" />}
            change={{ value: 0, trend: "neutral" }}
          />
        </div>

        {/* Charts Section */}
        <div className="grid gap-4 grid-cols-1 lg:grid-cols-3">
          {/* Revenue Chart */}
          <ChartContainer 
            title="Revenue & Orders" 
            description="Monthly performance"
            tabs={["30 Days", "60 Days", "90 Days"]}
            fullWidth
            className="col-span-full lg:col-span-2"
          >
            <RevenueChart data={timeSeriesData} />
          </ChartContainer>

          {/* Alerts Card */}
          <div className="col-span-full lg:col-span-1">
            <ChartContainer title="Alerts & Notifications">
              <div className="space-y-4 pb-4">
                <div className="flex items-start gap-3 p-3 rounded-lg bg-amber-50 border border-amber-200">
                  <AlertTriangle className="h-5 w-5 text-amber-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-amber-800">Low Stock Alert</h4>
                    <p className="text-sm text-amber-700">1 product is running low on inventory</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 rounded-lg bg-blue-50 border border-blue-200">
                  <Inbox className="h-5 w-5 text-blue-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-blue-800">Pending Orders</h4>
                    <p className="text-sm text-blue-700">{dashboardStats.orders.pending} orders require processing</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 rounded-lg bg-purple-50 border border-purple-200">
                  <ArrowUpRight className="h-5 w-5 text-purple-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-purple-800">Revenue Increase</h4>
                    <p className="text-sm text-purple-700">12.5% increase compared to last month</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-3 p-3 rounded-lg bg-indigo-50 border border-indigo-200">
                  <Clock className="h-5 w-5 text-indigo-500 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-indigo-800">New Customers</h4>
                    <p className="text-sm text-indigo-700">{dashboardStats.customers.new} new customers this month</p>
                  </div>
                </div>
              </div>
            </ChartContainer>
          </div>
        </div>

        {/* Lower Section */}
        <div className="grid gap-4 grid-cols-1 lg:grid-cols-7">
          {/* Recent Orders */}
          <ChartContainer 
            title="Recent Orders" 
            className="col-span-full lg:col-span-4"
          >
            <DataTable 
              data={orders.slice().sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime())} 
              columns={orderColumns} 
              searchable={false}
              pagination={false}
              actions={[
                { label: "View Details", onClick: () => {} },
                { label: "Update Status", onClick: () => {} },
              ]}
            />
          </ChartContainer>

          {/* Charts */}
          <div className="grid gap-4 col-span-full lg:col-span-3">
            <ChartContainer title="Product Categories">
              <PieChart data={productCategoryData} height={200} />
            </ChartContainer>
            
            <ChartContainer title="Revenue Sources">
              <PieChart data={revenueByChannel} height={200} />
            </ChartContainer>
          </div>
        </div>

        {/* Low Stock Products */}
        <ChartContainer title="Low Stock Products">
          <DataTable 
            data={lowStockProducts} 
            columns={productColumns} 
            searchable={false}
            pagination={false}
            actions={[
              { label: "Update Stock", onClick: () => {} },
              { label: "View Details", onClick: () => {} },
            ]}
          />
        </ChartContainer>
      </div>
    </DashboardLayout>
  );
}