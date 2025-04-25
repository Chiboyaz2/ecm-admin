"use client";

import { useState } from "react";
import DashboardLayout from "@/components/layouts/dashboard-layout";
import { ChartContainer } from "@/components/dashboard/chart-container";
import { RevenueChart } from "@/components/dashboard/revenue-chart";
import { PieChart } from "@/components/dashboard/pie-chart";
import { StatsCard } from "@/components/dashboard/stats-card";
import { timeSeriesData, productCategoryData, revenueByChannel, dashboardStats } from "@/lib/data";
import { formatCurrency } from "@/lib/utils";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { DataTable } from "@/components/dashboard/data-table";
import { Progress } from "@/components/ui/progress";
import { CalendarIcon, DollarSign, Download, ShoppingCart, Truck, Users } from "lucide-react";
import { format } from "date-fns";

export default function AnalyticsPage() {
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [dateRange, setDateRange] = useState<"30" | "60" | "90">("30");
  
  // Top selling products
  const topProducts = [
    { name: "Wireless Bluetooth Earbuds", sales: 38, revenue: 4939.62 },
    { name: "Ergonomic Office Chair", sales: 14, revenue: 3499.86 },
    { name: "Modern Desk Lamp", sales: 28, revenue: 2519.72 },
    { name: "Smart Fitness Watch", sales: 12, revenue: 2159.88 },
    { name: "Ceramic Plant Pot Set", sales: 24, revenue: 1199.76 },
  ];

  const topProductColumns = [
    {
      key: "name",
      title: "Product",
      render: (item) => <span className="font-medium">{item.name}</span>,
    },
    {
      key: "sales",
      title: "Units Sold",
      render: (item) => <span>{item.sales}</span>,
    },
    {
      key: "revenue",
      title: "Revenue",
      render: (item) => <span>{formatCurrency(item.revenue)}</span>,
    },
  ];

  // Device data
  const deviceData = [
    { name: "Desktop", value: 48 },
    { name: "Mobile", value: 38 },
    { name: "Tablet", value: 14 },
  ];

  // Traffic source data
  const trafficSourceData = [
    { name: "Direct", value: 35 },
    { name: "Organic Search", value: 25 },
    { name: "Social Media", value: 20 },
    { name: "Referral", value: 12 },
    { name: "Email", value: 8 },
  ];

  // Customer acquisition cost data
  const customerAcquisitionData = [
    { month: "Jan", cost: 22.45 },
    { month: "Feb", cost: 20.98 },
    { month: "Mar", cost: 18.56 },
    { month: "Apr", cost: 21.32 },
    { month: "May", cost: 19.87 },
    { month: "Jun", cost: 17.65 },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h1 className="text-3xl font-bold tracking-tight">Analytics</h1>
          <div className="flex items-center gap-2">
            <Popover>
              <PopoverTrigger asChild>
                <Button
                  variant={"outline"}
                  className="justify-start text-left font-normal"
                >
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "MMM d, yyyy") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0" align="end">
                <Calendar
                  mode="single"
                  selected={date}
                  onSelect={setDate}
                  initialFocus
                />
              </PopoverContent>
            </Popover>
            <Button variant="outline">
              <Download className="h-4 w-4 mr-2" />
              Export
            </Button>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">
          <StatsCard 
            title="Total Revenue" 
            value={formatCurrency(dashboardStats.revenue.monthly)} 
            icon={<DollarSign className="h-5 w-5" />}
            change={{ value: 12.5, trend: "up" }}
          />
          <StatsCard 
            title="Orders" 
            value={dashboardStats.orders.total.toString()} 
            icon={<ShoppingCart className="h-5 w-5" />}
            change={{ value: 8.2, trend: "up" }}
          />
          <StatsCard 
            title="New Customers" 
            value={dashboardStats.customers.new.toString()} 
            icon={<Users className="h-5 w-5" />}
            change={{ value: 5.3, trend: "up" }}
          />
          <StatsCard 
            title="Average Order Value" 
            value={formatCurrency(dashboardStats.revenue.monthly / dashboardStats.orders.total)} 
            icon={<Truck className="h-5 w-5" />}
            change={{ value: 3.7, trend: "up" }}
          />
        </div>

        {/* Revenue Chart */}
        <ChartContainer 
          title="Sales Performance" 
          description="Revenue and order trends"
          tabs={["30 Days", "60 Days", "90 Days"]}
          fullWidth
        >
          <RevenueChart data={timeSeriesData} />
        </ChartContainer>

        {/* Second Row */}
        <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
          <ChartContainer 
            title="Revenue Sources" 
            className="col-span-1"
          >
            <PieChart data={revenueByChannel} height={230} />
          </ChartContainer>
          
          <ChartContainer 
            title="Product Categories" 
            className="col-span-1"
          >
            <PieChart data={productCategoryData} height={230} />
          </ChartContainer>
          
          <ChartContainer 
            title="Device Distribution" 
            className="col-span-1"
          >
            <PieChart data={deviceData} height={230} />
          </ChartContainer>
        </div>

        {/* Third Row */}
        <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
          <ChartContainer 
            title="Top Selling Products" 
            className="col-span-3 md:col-span-2"
          >
            <DataTable 
              data={topProducts} 
              columns={topProductColumns}
              searchable={false}
              pagination={false}
            />
          </ChartContainer>
          
          <ChartContainer 
            title="Traffic Sources" 
            className="col-span-3 md:col-span-1"
          >
            <div className="space-y-3 py-2">
              {trafficSourceData.map((source, index) => (
                <div key={index} className="space-y-1">
                  <div className="flex justify-between text-sm">
                    <span>{source.name}</span>
                    <span className="font-medium">{source.value}%</span>
                  </div>
                  <Progress value={source.value} className="h-2" />
                </div>
              ))}
            </div>
          </ChartContainer>
        </div>

        {/* Fourth Row */}
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Customer Acquisition Cost</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {customerAcquisitionData.map((data, index) => (
                  <div key={index} className="flex items-center py-1">
                    <div className="w-12 text-sm">{data.month}</div>
                    <div className="flex-1 mx-3">
                      <div className="h-4 rounded-full bg-muted overflow-hidden">
                        <div 
                          className="h-full bg-primary rounded-full" 
                          style={{ 
                            width: `${(data.cost / Math.max(...customerAcquisitionData.map(d => d.cost))) * 100}%` 
                          }}
                        ></div>
                      </div>
                    </div>
                    <div className="text-sm font-medium">${data.cost.toFixed(2)}</div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-lg">Conversion Analytics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div className="p-4 rounded-md bg-muted/50 text-center">
                  <div className="text-2xl font-bold">4.8%</div>
                  <div className="text-sm text-muted-foreground">Conversion Rate</div>
                  <div className="text-xs text-green-600 mt-1">↑ 0.6% from last month</div>
                </div>
                
                <div className="p-4 rounded-md bg-muted/50 text-center">
                  <div className="text-2xl font-bold">3.2</div>
                  <div className="text-sm text-muted-foreground">Pages / Session</div>
                  <div className="text-xs text-red-600 mt-1">↓ 0.3 from last month</div>
                </div>
                
                <div className="p-4 rounded-md bg-muted/50 text-center">
                  <div className="text-2xl font-bold">2:45</div>
                  <div className="text-sm text-muted-foreground">Avg. Session Time</div>
                  <div className="text-xs text-green-600 mt-1">↑ 0:15 from last month</div>
                </div>
                
                <div className="p-4 rounded-md bg-muted/50 text-center">
                  <div className="text-2xl font-bold">36%</div>
                  <div className="text-sm text-muted-foreground">Bounce Rate</div>
                  <div className="text-xs text-red-600 mt-1">↑ 2% from last month</div>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </DashboardLayout>
  );
}