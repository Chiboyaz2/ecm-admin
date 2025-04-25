import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Product } from "@/lib/types";
import { formatCurrency, getInventoryStatusColor } from "@/lib/utils";
import Image from "next/image";
import { StatusBadge } from "./status-badge";

interface ProductCardProps {
  product: Product;
  onClick?: () => void;
}

export function ProductCard({ product, onClick }: ProductCardProps) {
  return (
    <Card 
      className="overflow-hidden transition-all hover:shadow-md cursor-pointer" 
      onClick={onClick}
    >
      <div className="relative h-48 w-full bg-muted">
        {product.images && product.images.length > 0 ? (
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            className="object-cover"
          />
        ) : (
          <div className="flex h-full items-center justify-center text-muted-foreground">
            No image
          </div>
        )}
        <div className="absolute top-2 right-2">
          <StatusBadge status={product.status} inverted />
        </div>
      </div>
      <CardContent className="p-4">
        <div className="space-y-2">
          <div className="font-medium truncate">{product.name}</div>
          <div className="flex justify-between items-center">
            <div className="font-semibold text-lg">
              {formatCurrency(product.price)}
            </div>
            <Badge 
              variant="outline" 
              className={getInventoryStatusColor(product.inventory)}
            >
              {product.inventory === 0 
                ? "Out of stock" 
                : product.inventory < 10 
                  ? `Low: ${product.inventory}`
                  : product.inventory}
            </Badge>
          </div>
          <div className="text-xs text-muted-foreground truncate">{product.category}</div>
        </div>
      </CardContent>
    </Card>
  );
}