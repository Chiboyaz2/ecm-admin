"use client";

import { useState } from "react";
import DashboardLayout from "@/components/layouts/dashboard-layout";
import { ProductCard } from "@/components/dashboard/product-card";
import { DataTable } from "@/components/dashboard/data-table";
import { StatusBadge } from "@/components/dashboard/status-badge";
import { products } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Grid, List, Plus } from "lucide-react";

export default function ProductsPage() {
  const [view, setView] = useState<"grid" | "list">("grid");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [showProductDialog, setShowProductDialog] = useState(false);

  const productColumns = [
    {
      key: "name",
      title: "Product",
      render: (product) => (
        <div className="flex items-center gap-3">
          {product.images && product.images.length > 0 ? (
            <div className="h-10 w-10 rounded-md bg-muted overflow-hidden">
              <img
                src={product.images[0]}
                alt={product.name}
                className="h-full w-full object-cover"
              />
            </div>
          ) : (
            <div className="h-10 w-10 rounded-md bg-muted flex items-center justify-center">
              <span className="text-xs text-muted-foreground">No img</span>
            </div>
          )}
          <span className="font-medium">{product.name}</span>
        </div>
      ),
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
    {
      key: "createdAt",
      title: "Created",
      render: (product) => <span>{formatDate(product.createdAt)}</span>,
    },
  ];

  const handleAddProduct = () => {
    setShowProductDialog(true);
  };

  return (
    <DashboardLayout>
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <h1 className="text-3xl font-bold tracking-tight">Products</h1>
          <div className="flex items-center gap-2">
            <Button onClick={handleAddProduct}>
              <Plus className="h-4 w-4 mr-2" />
              Add Product
            </Button>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 bg-card rounded-md p-4 border">
          <div className="flex flex-col gap-1">
            <h2 className="font-medium">Product Catalog</h2>
            <p className="text-sm text-muted-foreground">
              Manage your product inventory, pricing, and details
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <Select defaultValue="all">
              <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="draft">Draft</SelectItem>
                  <SelectItem value="archived">Archived</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>

            <Select defaultValue="all">
              <SelectTrigger className="w-[120px]">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="all">All Categories</SelectItem>
                  <SelectItem value="electronics">Electronics</SelectItem>
                  <SelectItem value="home">Home</SelectItem>
                  <SelectItem value="clothing">Clothing</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>

            <div className="flex items-center rounded-md border bg-card text-muted-foreground h-10">
              <Button 
                variant={view === "grid" ? "secondary" : "ghost"} 
                size="icon" 
                className="rounded-r-none"
                onClick={() => setView("grid")}
              >
                <Grid className="h-4 w-4" />
              </Button>
              <Button 
                variant={view === "list" ? "secondary" : "ghost"} 
                size="icon" 
                className="rounded-l-none border-l"
                onClick={() => setView("list")}
              >
                <List className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Products Display */}
        {view === "grid" ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
            {products.map((product) => (
              <ProductCard 
                key={product.id} 
                product={product} 
                onClick={() => setSelectedProduct(product)}
              />
            ))}
          </div>
        ) : (
          <DataTable 
            data={products} 
            columns={productColumns}
            onRowClick={(product) => setSelectedProduct(product)}
            actions={[
              { label: "Edit", onClick: () => {} },
              { label: "Duplicate", onClick: () => {} },
              { label: "Archive", onClick: () => {} },
              { label: "Delete", onClick: () => {} },
            ]}
            addNew={{
              label: "Add Product",
              onClick: handleAddProduct,
            }}
          />
        )}
      </div>

      {/* Add Product Dialog (Placeholder) */}
      <Dialog open={showProductDialog} onOpenChange={setShowProductDialog}>
        <DialogContent className="max-w-3xl">
          <DialogHeader>
            <DialogTitle>Add New Product</DialogTitle>
          </DialogHeader>
          
          <Tabs defaultValue="details">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger value="details">Details</TabsTrigger>
              <TabsTrigger value="pricing">Pricing</TabsTrigger>
              <TabsTrigger value="inventory">Inventory</TabsTrigger>
              <TabsTrigger value="media">Media</TabsTrigger>
            </TabsList>
            
            <TabsContent value="details" className="space-y-4 py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Product Name</label>
                <Input placeholder="Enter product name" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Description</label>
                <Input placeholder="Enter product description" />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Category</label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="electronics">Electronics</SelectItem>
                    <SelectItem value="home-decor">Home Decor</SelectItem>
                    <SelectItem value="furniture">Furniture</SelectItem>
                    <SelectItem value="kitchen">Kitchen</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium">Status</label>
                <Select defaultValue="draft">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="draft">Draft</SelectItem>
                    <SelectItem value="archived">Archived</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </TabsContent>
            
            <TabsContent value="pricing" className="py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Price</label>
                <Input type="number" placeholder="0.00" />
              </div>
            </TabsContent>
            
            <TabsContent value="inventory" className="py-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Stock Quantity</label>
                <Input type="number" placeholder="0" />
              </div>
            </TabsContent>
            
            <TabsContent value="media" className="py-4">
              <div className="border-2 border-dashed rounded-md p-10 text-center">
                <p className="text-muted-foreground">Drag and drop images here or click to upload</p>
              </div>
            </TabsContent>
          </Tabs>
          
          <div className="flex justify-end gap-2 mt-4">
            <Button variant="outline" onClick={() => setShowProductDialog(false)}>Cancel</Button>
            <Button>Save Product</Button>
          </div>
        </DialogContent>
      </Dialog>
    </DashboardLayout>
  );
}