"use client";

import { useState } from "react";
import DashboardLayout from "@/components/layouts/dashboard-layout";
import { DataTable } from "@/components/dashboard/data-table";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { campaigns } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PieChart } from "@/components/dashboard/pie-chart";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { CalendarIcon, Mail, Megaphone, PenSquare, Plus, Tag, Target } from "lucide-react";
import { format } from "date-fns";

export default function MarketingPage() {
  const [selectedCampaign, setSelectedCampaign] = useState(null);
  const [campaignDialogOpen, setCampaignDialogOpen] = useState(false);
  const [newCampaignDialogOpen, setNewCampaignDialogOpen] = useState(false);
  const [date, setDate] = useState<Date | undefined>(new Date());

  const campaignColumns = [
    {
      key: "name",
      title: "Campaign Name",
      render: (campaign) => (
        <div className="flex items-start gap-3">
          <div className={`h-9 w-9 rounded-md flex items-center justify-center 
            ${campaign.type === 'email' ? 'bg-blue-100 text-blue-700' : 
              campaign.type === 'discount' ? 'bg-green-100 text-green-700' : 
              'bg-purple-100 text-purple-700'}`}>
            {campaign.type === 'email' ? <Mail size={18} /> : 
             campaign.type === 'discount' ? <Tag size={18} /> : 
             <Megaphone size={18} />}
          </div>
          <div>
            <div className="font-medium">{campaign.name}</div>
            <div className="text-xs text-muted-foreground capitalize">{campaign.type}</div>
          </div>
        </div>
      ),
    },
    {
      key: "status",
      title: "Status",
      render: (campaign) => <StatusBadge status={campaign.status} />,
    },
    {
      key: "dates",
      title: "Date Range",
      render: (campaign) => (
        <div>
          <div>{formatDate(campaign.startDate)}</div>
          {campaign.endDate && (
            <div className="text-xs text-muted-foreground">
              to {formatDate(campaign.endDate)}
            </div>
          )}
        </div>
      ),
    },
    {
      key: "budget",
      title: "Budget",
      render: (campaign) => <span>{campaign.budget ? formatCurrency(campaign.budget) : "—"}</span>,
    },
    {
      key: "performance",
      title: "Performance",
      render: (campaign) => {
        if (!campaign.performance) return <span>Not started</span>;
        
        const conversionRate = (campaign.performance.conversions / campaign.performance.clicks * 100).toFixed(1);
        return (
          <div className="space-y-1">
            <div className="flex justify-between text-xs">
              <span>Conversion Rate</span>
              <span className="font-medium">{conversionRate}%</span>
            </div>
            <Progress value={parseFloat(conversionRate) * 3} className="h-2" />
          </div>
        );
      },
    },
    {
      key: "revenue",
      title: "Revenue",
      render: (campaign) => <span>{campaign.performance ? formatCurrency(campaign.performance.revenue) : "—"}</span>,
    },
  ];

  const handleViewCampaign = (campaign) => {
    setSelectedCampaign(campaign);
    setCampaignDialogOpen(true);
  };

  const handleAddCampaign = () => {
    setNewCampaignDialogOpen(true);
  };

  // Sample data for conversion funnel
  const conversionFunnelData = [
    { name: "Impressions", value: 15420 },
    { name: "Clicks", value: 3254 },
    { name: "Add to Cart", value: 872 },
    { name: "Purchases", value: 387 },
  ];

  // Revenue contribution data
  const revenueContributionData = [
    { name: "Email Campaigns", value: 35 },
    { name: "Discount Codes", value: 45 },
    { name: "Promotions", value: 20 },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h1 className="text-3xl font-bold tracking-tight">Marketing</h1>
          <div className="flex items-center gap-2">
            <Button onClick={handleAddCampaign}>
              <Plus className="h-4 w-4 mr-2" />
              New Campaign
            </Button>
          </div>
        </div>

        {/* Marketing Overview */}
        <div className="grid gap-4 grid-cols-1 lg:grid-cols-3">
          <Card className="col-span-full lg:col-span-2">
            <CardHeader>
              <CardTitle>Campaign Performance</CardTitle>
              <CardDescription>Overview of active marketing campaigns</CardDescription>
            </CardHeader>
            <CardContent>
              <DataTable 
                data={campaigns} 
                columns={campaignColumns}
                onRowClick={handleViewCampaign}
                actions={[
                  { label: "View Details", onClick: handleViewCampaign },
                  { label: "Edit Campaign", onClick: () => {} },
                  { label: "Duplicate", onClick: () => {} },
                ]}
                pagination={false}
                searchable={false}
              />
            </CardContent>
          </Card>

          <div className="col-span-full lg:col-span-1 space-y-4">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Conversion Funnel</CardTitle>
              </CardHeader>
              <CardContent className="pt-0">
                <div className="space-y-4">
                  {conversionFunnelData.map((step, index) => (
                    <div key={index} className="space-y-1">
                      <div className="flex justify-between text-sm">
                        <span>{step.name}</span>
                        <span className="font-medium">{step.value.toLocaleString()}</span>
                      </div>
                      <Progress 
                        value={step.value / conversionFunnelData[0].value * 100} 
                        className="h-2"
                      />
                      {index < conversionFunnelData.length - 1 && (
                        <div className="text-xs text-muted-foreground text-right">
                          {(conversionFunnelData[index + 1].value / step.value * 100).toFixed(1)}% conversion
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader className="pb-2">
                <CardTitle className="text-base">Revenue by Campaign Type</CardTitle>
              </CardHeader>
              <CardContent>
                <PieChart data={revenueContributionData} height={180} />
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Campaign Categories */}
        <div className="grid gap-4 grid-cols-1 md:grid-cols-3">
          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center">
                  <Mail className="h-5 w-5 mr-2 text-blue-600" />
                  Email Campaigns
                </CardTitle>
                <Badge variant="outline" className="font-normal">2 active</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="p-3 border rounded-md">
                  <div className="font-medium">New Customer Welcome</div>
                  <div className="flex justify-between items-center mt-1">
                    <div className="text-sm text-muted-foreground">320 conversions</div>
                    <div className="text-sm font-medium">{formatCurrency(9650)}</div>
                  </div>
                </div>
                <div className="p-3 border rounded-md">
                  <div className="font-medium">Abandoned Cart Recovery</div>
                  <div className="flex justify-between items-center mt-1">
                    <div className="text-sm text-muted-foreground">256 conversions</div>
                    <div className="text-sm font-medium">{formatCurrency(7890)}</div>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-2">
                  <Plus className="h-4 w-4 mr-2" />
                  New Email Campaign
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center">
                  <Tag className="h-5 w-5 mr-2 text-green-600" />
                  Discount Codes
                </CardTitle>
                <Badge variant="outline" className="font-normal">1 active</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="p-3 border rounded-md">
                  <div className="font-medium">Holiday Season Special</div>
                  <div className="flex justify-between items-center mt-1">
                    <div className="text-sm text-muted-foreground">387 conversions</div>
                    <div className="text-sm font-medium">{formatCurrency(12480)}</div>
                  </div>
                </div>
                <div className="p-3 border rounded-md border-dashed">
                  <div className="text-center py-2 text-muted-foreground text-sm">
                    Add another discount campaign
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-2">
                  <Plus className="h-4 w-4 mr-2" />
                  New Discount Campaign
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <CardTitle className="text-lg flex items-center">
                  <Megaphone className="h-5 w-5 mr-2 text-purple-600" />
                  Promotions
                </CardTitle>
                <Badge variant="outline" className="font-normal">1 scheduled</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <div className="p-3 border rounded-md">
                  <div className="font-medium">Spring Collection Launch</div>
                  <div className="flex justify-between items-center mt-1">
                    <StatusBadge status="scheduled" />
                    <div className="text-sm">{formatDate(new Date('2024-03-01'))}</div>
                  </div>
                </div>
                <div className="p-3 border rounded-md">
                  <div className="font-medium">Black Friday Flash Sale</div>
                  <div className="flex justify-between items-center mt-1">
                    <StatusBadge status="completed" />
                    <div className="text-sm font-medium">{formatCurrency(45670)}</div>
                  </div>
                </div>
                <Button variant="outline" size="sm" className="w-full mt-2">
                  <Plus className="h-4 w-4 mr-2" />
                  New Promotion
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Campaign Detail Dialog */}
      {selectedCampaign && (
        <Dialog open={campaignDialogOpen} onOpenChange={setCampaignDialogOpen}>
          <DialogContent className="max-w-4xl">
            <DialogHeader>
              <DialogTitle className="text-xl">Campaign Details</DialogTitle>
            </DialogHeader>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-4">
              {/* Campaign Information */}
              <Card className="md:col-span-1">
                <CardContent className="pt-6">
                  <div className="space-y-4">
                    <div>
                      <div className={`h-12 w-12 rounded-md flex items-center justify-center mb-3
                        ${selectedCampaign.type === 'email' ? 'bg-blue-100 text-blue-700' : 
                          selectedCampaign.type === 'discount' ? 'bg-green-100 text-green-700' : 
                          'bg-purple-100 text-purple-700'}`}>
                        {selectedCampaign.type === 'email' ? <Mail size={24} /> : 
                        selectedCampaign.type === 'discount' ? <Tag size={24} /> : 
                        <Megaphone size={24} />}
                      </div>
                      <h2 className="text-xl font-semibold">{selectedCampaign.name}</h2>
                      <div className="flex items-center gap-2 mt-1">
                        <Badge variant="outline" className="font-normal capitalize">{selectedCampaign.type}</Badge>
                        <StatusBadge status={selectedCampaign.status} />
                      </div>
                    </div>

                    <div className="space-y-2 pt-3">
                      <div className="flex justify-between text-sm">
                        <span className="text-muted-foreground">Start Date</span>
                        <span>{formatDate(selectedCampaign.startDate)}</span>
                      </div>
                      {selectedCampaign.endDate && (
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">End Date</span>
                          <span>{formatDate(selectedCampaign.endDate)}</span>
                        </div>
                      )}
                      {selectedCampaign.budget && (
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Budget</span>
                          <span>{formatCurrency(selectedCampaign.budget)}</span>
                        </div>
                      )}
                    </div>

                    {selectedCampaign.performance && (
                      <div className="space-y-2 pt-3 border-t">
                        <div className="text-sm font-medium">Performance Summary</div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Impressions</span>
                          <span>{selectedCampaign.performance.impressions.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Clicks</span>
                          <span>{selectedCampaign.performance.clicks.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Conversions</span>
                          <span>{selectedCampaign.performance.conversions.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Revenue</span>
                          <span className="font-medium">{formatCurrency(selectedCampaign.performance.revenue)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">CTR</span>
                          <span className="font-medium">{(selectedCampaign.performance.clicks / selectedCampaign.performance.impressions * 100).toFixed(2)}%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">Conversion Rate</span>
                          <span className="font-medium">{(selectedCampaign.performance.conversions / selectedCampaign.performance.clicks * 100).toFixed(2)}%</span>
                        </div>
                        <div className="flex justify-between text-sm">
                          <span className="text-muted-foreground">ROI</span>
                          <span className="font-medium">
                            {selectedCampaign.budget ? 
                              `${((selectedCampaign.performance.revenue / selectedCampaign.budget - 1) * 100).toFixed(1)}%` : 
                              'N/A'}
                          </span>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="mt-6 space-y-2">
                    <Button className="w-full" variant="outline">
                      <PenSquare className="h-4 w-4 mr-2" />
                      Edit Campaign
                    </Button>
                    {selectedCampaign.status !== 'completed' && (
                      <Button className="w-full" variant="destructive">
                        Cancel Campaign
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>

              {/* Campaign Details Tabs */}
              <div className="md:col-span-2">
                <Tabs defaultValue="performance">
                  <TabsList className="grid grid-cols-3 w-full">
                    <TabsTrigger value="performance">Performance</TabsTrigger>
                    <TabsTrigger value="targeting">Targeting</TabsTrigger>
                    <TabsTrigger value="content">Content</TabsTrigger>
                  </TabsList>
                  
                  <TabsContent value="performance" className="pt-4">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg">Performance Metrics</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {selectedCampaign.performance ? (
                          <div className="space-y-6">
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                              <div className="p-3 border rounded-md">
                                <div className="text-muted-foreground text-xs">Impressions</div>
                                <div className="text-2xl font-bold mt-1">{selectedCampaign.performance.impressions.toLocaleString()}</div>
                              </div>
                              <div className="p-3 border rounded-md">
                                <div className="text-muted-foreground text-xs">Clicks</div>
                                <div className="text-2xl font-bold mt-1">{selectedCampaign.performance.clicks.toLocaleString()}</div>
                              </div>
                              <div className="p-3 border rounded-md">
                                <div className="text-muted-foreground text-xs">Conversions</div>
                                <div className="text-2xl font-bold mt-1">{selectedCampaign.performance.conversions.toLocaleString()}</div>
                              </div>
                              <div className="p-3 border rounded-md">
                                <div className="text-muted-foreground text-xs">Revenue</div>
                                <div className="text-2xl font-bold mt-1">{formatCurrency(selectedCampaign.performance.revenue)}</div>
                              </div>
                            </div>
                            
                            <div className="space-y-1">
                              <div className="flex justify-between text-sm">
                                <span>Conversion Funnel</span>
                              </div>
                              <div className="space-y-6 pt-2">
                                <div className="space-y-1">
                                  <div className="flex justify-between text-sm">
                                    <span>Impressions</span>
                                    <span className="font-medium">{selectedCampaign.performance.impressions.toLocaleString()}</span>
                                  </div>
                                  <Progress value={100} className="h-2" />
                                </div>
                                
                                <div className="space-y-1">
                                  <div className="flex justify-between text-sm">
                                    <span>Clicks</span>
                                    <span className="font-medium">{selectedCampaign.performance.clicks.toLocaleString()} ({(selectedCampaign.performance.clicks / selectedCampaign.performance.impressions * 100).toFixed(1)}%)</span>
                                  </div>
                                  <Progress 
                                    value={selectedCampaign.performance.clicks / selectedCampaign.performance.impressions * 100} 
                                    className="h-2" 
                                  />
                                </div>
                                
                                <div className="space-y-1">
                                  <div className="flex justify-between text-sm">
                                    <span>Conversions</span>
                                    <span className="font-medium">{selectedCampaign.performance.conversions.toLocaleString()} ({(selectedCampaign.performance.conversions / selectedCampaign.performance.clicks * 100).toFixed(1)}%)</span>
                                  </div>
                                  <Progress 
                                    value={selectedCampaign.performance.conversions / selectedCampaign.performance.impressions * 100} 
                                    className="h-2" 
                                  />
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="text-center py-6">
                            <Target className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
                            <h3 className="font-medium text-lg">No Performance Data</h3>
                            <p className="text-muted-foreground">This campaign hasn't started yet or has no data.</p>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>
                  
                  <TabsContent value="targeting" className="pt-4">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg">Target Audience</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="space-y-4">
                          <div>
                            <h3 className="text-sm font-medium mb-2">Customer Segments</h3>
                            <div className="flex flex-wrap gap-2">
                              <Badge variant="secondary">New Customers</Badge>
                              <Badge variant="secondary">Past Purchasers</Badge>
                              <Badge variant="secondary">High Value ($200+)</Badge>
                            </div>
                          </div>
                          
                          <div>
                            <h3 className="text-sm font-medium mb-2">Demographics</h3>
                            <div className="grid grid-cols-2 gap-4">
                              <div className="border rounded-md p-3">
                                <div className="text-sm font-medium">Age Range</div>
                                <div className="text-sm text-muted-foreground">25-45</div>
                              </div>
                              <div className="border rounded-md p-3">
                                <div className="text-sm font-medium">Locations</div>
                                <div className="text-sm text-muted-foreground">US, Canada, UK</div>
                              </div>
                            </div>
                          </div>
                          
                          <div>
                            <h3 className="text-sm font-medium mb-2">Behavioral Targeting</h3>
                            <div className="border rounded-md p-3">
                              <div className="text-sm">
                                <span className="font-medium">Purchase History:</span> Customers who purchased in the last 90 days
                              </div>
                              <div className="text-sm mt-1">
                                <span className="font-medium">Product Categories:</span> Electronics, Accessories
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>
                  
                  <TabsContent value="content" className="pt-4">
                    <Card>
                      <CardHeader className="pb-2">
                        <CardTitle className="text-lg">Campaign Content</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {selectedCampaign.type === 'email' ? (
                          <div className="space-y-4">
                            <div>
                              <h3 className="text-sm font-medium mb-2">Email Template</h3>
                              <div className="border rounded-md p-4">
                                <div className="font-medium mb-2">Subject: Special Offer Just For You!</div>
                                <div className="border-b pb-2 mb-2">
                                  From: Commerce Hub <span className="text-muted-foreground">&lt;marketing@commercehub.com&gt;</span>
                                </div>
                                <div className="rounded-md bg-muted h-40 flex items-center justify-center">
                                  [Email Content Preview]
                                </div>
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <h3 className="text-sm font-medium mb-2">Sending Schedule</h3>
                                <div className="border rounded-md p-3">
                                  <div className="text-sm"><span className="font-medium">First Email:</span> {formatDate(selectedCampaign.startDate)}</div>
                                  <div className="text-sm mt-1"><span className="font-medium">Follow-up:</span> 3 days after opening</div>
                                  <div className="text-sm mt-1"><span className="font-medium">Final Reminder:</span> 7 days after opening</div>
                                </div>
                              </div>
                              <div>
                                <h3 className="text-sm font-medium mb-2">A/B Testing</h3>
                                <div className="border rounded-md p-3">
                                  <div className="text-sm"><span className="font-medium">Subject Line A:</span> Special Offer Just For You!</div>
                                  <div className="text-sm mt-1"><span className="font-medium">Subject Line B:</span> Don't Miss This Limited Deal</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : selectedCampaign.type === 'discount' ? (
                          <div className="space-y-4">
                            <div>
                              <h3 className="text-sm font-medium mb-2">Discount Details</h3>
                              <div className="border rounded-md p-4">
                                <div className="font-medium mb-2">Holiday Season Special - 20% OFF</div>
                                <div className="flex gap-2 mb-3">
                                  <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">HOLIDAY20</Badge>
                                  <Badge variant="outline">Sitewide</Badge>
                                </div>
                                <div className="text-sm text-muted-foreground">
                                  Valid from {formatDate(selectedCampaign.startDate)} to {formatDate(selectedCampaign.endDate)}
                                </div>
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <h3 className="text-sm font-medium mb-2">Restrictions</h3>
                                <div className="border rounded-md p-3">
                                  <div className="text-sm">- Minimum purchase: $50</div>
                                  <div className="text-sm mt-1">- One use per customer</div>
                                  <div className="text-sm mt-1">- Cannot combine with other offers</div>
                                </div>
                              </div>
                              <div>
                                <h3 className="text-sm font-medium mb-2">Distribution</h3>
                                <div className="border rounded-md p-3">
                                  <div className="text-sm">- Email to customers</div>
                                  <div className="text-sm mt-1">- Website banner</div>
                                  <div className="text-sm mt-1">- Social media posts</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        ) : (
                          <div className="space-y-4">
                            <div>
                              <h3 className="text-sm font-medium mb-2">Promotion Details</h3>
                              <div className="border rounded-md p-4">
                                <div className="font-medium mb-2">Spring Collection Launch</div>
                                <div className="text-sm text-muted-foreground">
                                  Launching new spring product line with feature spotlights and limited-time offers.
                                </div>
                              </div>
                            </div>
                            
                            <div className="grid grid-cols-2 gap-4">
                              <div>
                                <h3 className="text-sm font-medium mb-2">Marketing Channels</h3>
                                <div className="border rounded-md p-3">
                                  <div className="text-sm">- Website Homepage Banner</div>
                                  <div className="text-sm mt-1">- Email Newsletter</div>
                                  <div className="text-sm mt-1">- Instagram Campaign</div>
                                  <div className="text-sm mt-1">- Google Shopping Ads</div>
                                </div>
                              </div>
                              <div>
                                <h3 className="text-sm font-medium mb-2">Creative Assets</h3>
                                <div className="border rounded-md p-3">
                                  <div className="text-sm">- Hero Banner Design (3 versions)</div>
                                  <div className="text-sm mt-1">- Product Photography</div>
                                  <div className="text-sm mt-1">- Video Showcase (30sec)</div>
                                </div>
                              </div>
                            </div>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            </div>

            <div className="flex justify-end gap-2 mt-4">
              <Button variant="outline" onClick={() => setCampaignDialogOpen(false)}>Close</Button>
            </div>
          </DialogContent>
        </Dialog>
      )}

      {/* New Campaign Dialog */}
      <Dialog open={newCampaignDialogOpen} onOpenChange={setNewCampaignDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-xl">Create New Campaign</DialogTitle>
          </DialogHeader>

          <Tabs defaultValue="details">
            <TabsList className="grid w-full grid-cols-3">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="targeting">Targeting</TabsTrigger>
              <TabsTrigger value="content">Content</TabsTrigger>
            </TabsList>
            
            <TabsContent value="details" className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Campaign Name</label>
                <Input placeholder="Enter campaign name" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Campaign Type</label>
                <div className="grid grid-cols-3 gap-3">
                  <div className="flex flex-col items-center border rounded-md p-3 cursor-pointer hover:bg-muted">
                    <Mail className="h-8 w-8 text-blue-600 mb-2" />
                    <span className="text-sm font-medium">Email</span>
                  </div>
                  <div className="flex flex-col items-center border rounded-md p-3 cursor-pointer hover:bg-muted">
                    <Tag className="h-8 w-8 text-green-600 mb-2" />
                    <span className="text-sm font-medium">Discount</span>
                  </div>
                  <div className="flex flex-col items-center border rounded-md p-3 cursor-pointer hover:bg-muted">
                    <Megaphone className="h-8 w-8 text-purple-600 mb-2" />
                    <span className="text-sm font-medium">Promotion</span>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Start Date</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, "PPP") : <span>Pick a date</span>}
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium">End Date (Optional)</label>
                  <Popover>
                    <PopoverTrigger asChild>
                      <Button
                        variant={"outline"}
                        className="w-full justify-start text-left font-normal"
                      >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        <span>Pick a date</span>
                      </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                      <Calendar
                        mode="single"
                        initialFocus
                      />
                    </PopoverContent>
                  </Popover>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Budget (Optional)</label>
                <Input type="number" placeholder="0.00" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Status</label>
                <div className="grid grid-cols-3 gap-3">
                  <div className="border rounded-md p-2 text-center cursor-pointer hover:bg-muted">
                    <span className="text-sm">Draft</span>
                  </div>
                  <div className="border rounded-md p-2 text-center cursor-pointer hover:bg-muted">
                    <span className="text-sm">Scheduled</span>
                  </div>
                  <div className="border rounded-md p-2 text-center cursor-pointer hover:bg-muted">
                    <span className="text-sm">Active</span>
                  </div>
                </div>
              </div>
            </TabsContent>
            
            <TabsContent value="targeting" className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Target Audience</label>
                <div className="grid grid-cols-2 gap-3">
                  <div className="border rounded-md p-2 text-center cursor-pointer hover:bg-muted">
                    <span className="text-sm">All Customers</span>
                  </div>
                  <div className="border rounded-md p-2 text-center cursor-pointer hover:bg-muted">
                    <span className="text-sm">New Customers</span>
                  </div>
                  <div className="border rounded-md p-2 text-center cursor-pointer hover:bg-muted">
                    <span className="text-sm">Returning Customers</span>
                  </div>
                  <div className="border rounded-md p-2 text-center cursor-pointer hover:bg-muted">
                    <span className="text-sm">High-Value Customers</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Demographics</label>
                <Input placeholder="Define age range, location, etc." />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Behavior Targeting</label>
                <Textarea placeholder="Describe customer behaviors to target (e.g., abandoned carts, product views)" />
              </div>
            </TabsContent>
            
            <TabsContent value="content" className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Campaign Message</label>
                <Textarea placeholder="Enter the main message of your campaign" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Call to Action</label>
                <Input placeholder="e.g., Shop Now, Learn More, Get Started" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Creative Assets</label>
                <div className="border-2 border-dashed rounded-md p-10 text-center">
                  <p className="text-muted-foreground">Drag and drop images here or click to upload</p>
                </div>
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={() => setNewCampaignDialogOpen(false)}>Cancel</Button>
            <Button>Create Campaign</Button>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}