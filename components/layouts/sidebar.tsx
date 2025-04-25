"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { 
  LayoutDashboard, 
  Package,
  ShoppingCart,
  Users,
  BarChart3,
  Settings,
  Megaphone,
  TagIcon,
  ChevronsLeft,
  ChevronsRight,
  LayoutGrid,
  Warehouse,
  ChevronDown,
  ChevronRight,
  Store,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";

interface SidebarProps {
  isOpen: boolean;
  toggleSidebar: () => void;
}

interface SidebarItemProps {
  icon: React.ReactNode;
  label: string;
  href: string;
  isActive: boolean;
  badge?: number;
  isCollapsed?: boolean;
  isSubItem?: boolean;
  onClick?: () => void;
}

const SidebarItem = ({ 
  icon, 
  label, 
  href, 
  isActive, 
  badge,
  isCollapsed = false,
  isSubItem = false,
  onClick 
}: SidebarItemProps) => {
  return (
    <Link
      href={href}
      className={cn(
        "flex items-center gap-2 px-3 py-2 rounded-md transition-colors",
        isActive 
          ? "bg-primary text-primary-foreground hover:bg-primary/90" 
          : "hover:bg-accent",
        isSubItem && "pl-10 text-sm",
        isCollapsed && "justify-center px-2"
      )}
      onClick={onClick}
    >
      {icon}
      {!isCollapsed && (
        <>
          <span className="flex-1">{label}</span>
          {badge && (
            <Badge variant="secondary" className="font-normal">
              {badge}
            </Badge>
          )}
        </>
      )}
    </Link>
  );
};

export default function Sidebar({ isOpen, toggleSidebar }: SidebarProps) {
  const pathname = usePathname();
  const [openSubmenu, setOpenSubmenu] = useState<string | null>("products");

  const toggleSubmenu = (menu: string) => {
    setOpenSubmenu(openSubmenu === menu ? null : menu);
  };

  const sidebarWidth = isOpen ? "w-64" : "w-16";

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-20 flex h-full flex-col border-r bg-card transition-all duration-200 ease-in-out",
        sidebarWidth,
        isOpen ? "translate-x-0" : "-translate-x-0"
      )}
    >
      {/* Logo/App Name */}
      <div className="flex h-16 items-center border-b px-4">
        {isOpen ? (
          <div className="flex items-center gap-2">
            <Store size={26} className="text-primary" />
            <span className="font-semibold text-lg">Commerce Hub</span>
          </div>
        ) : (
          <div className="flex justify-center w-full">
            <Store size={24} className="text-primary" />
          </div>
        )}
      </div>

      {/* Sidebar Items */}
      <ScrollArea className="flex-1">
        <div className="flex flex-col gap-1 p-2">
          <SidebarItem
            icon={<LayoutDashboard size={isOpen ? 18 : 20} />}
            label="Dashboard"
            href="/"
            isActive={pathname === "/"}
            isCollapsed={!isOpen}
          />
          
          {/* Products Section */}
          <div className="mt-2">
            <div 
              className={cn(
                "flex items-center gap-2 px-3 py-2 rounded-md transition-colors cursor-pointer",
                pathname.includes('/products') && !isOpen
                  ? "bg-primary text-primary-foreground hover:bg-primary/90" 
                  : "hover:bg-accent",
                !isOpen && "justify-center px-2"
              )}
              onClick={() => isOpen && toggleSubmenu("products")}
            >
              <Package size={isOpen ? 18 : 20} />
              {isOpen && (
                <>
                  <span className="flex-1 font-medium">Products</span>
                  {openSubmenu === "products" ? (
                    <ChevronDown size={16} />
                  ) : (
                    <ChevronRight size={16} />
                  )}
                </>
              )}
            </div>
            {isOpen && openSubmenu === "products" && (
              <div className="mt-1 ml-2 space-y-1">
                <SidebarItem
                  icon={<LayoutGrid size={16} />}
                  label="All Products"
                  href="/products"
                  isActive={pathname === "/products"}
                  isSubItem
                />
                <SidebarItem
                  icon={<TagIcon size={16} />}
                  label="Categories"
                  href="/products/categories"
                  isActive={pathname === "/products/categories"}
                  isSubItem
                />
                <SidebarItem
                  icon={<Warehouse size={16} />}
                  label="Inventory"
                  href="/products/inventory"
                  isActive={pathname === "/products/inventory"}
                  isSubItem
                  badge={1}
                />
              </div>
            )}
          </div>
          
          <SidebarItem
            icon={<ShoppingCart size={isOpen ? 18 : 20} />}
            label="Orders"
            href="/orders"
            isActive={pathname.includes("/orders")}
            badge={2}
            isCollapsed={!isOpen}
          />
          
          <SidebarItem
            icon={<Users size={isOpen ? 18 : 20} />}
            label="Customers"
            href="/customers"
            isActive={pathname.includes("/customers")}
            isCollapsed={!isOpen}
          />
          
          <SidebarItem
            icon={<Megaphone size={isOpen ? 18 : 20} />}
            label="Marketing"
            href="/marketing"
            isActive={pathname.includes("/marketing")}
            isCollapsed={!isOpen}
          />
          
          <SidebarItem
            icon={<BarChart3 size={isOpen ? 18 : 20} />}
            label="Analytics"
            href="/analytics"
            isActive={pathname.includes("/analytics")}
            isCollapsed={!isOpen}
          />
          
          <SidebarItem
            icon={<Settings size={isOpen ? 18 : 20} />}
            label="Settings"
            href="/settings"
            isActive={pathname.includes("/settings")}
            isCollapsed={!isOpen}
          />
        </div>
      </ScrollArea>

      {/* Toggle Button */}
      <div className="border-t p-2">
        <Button
          variant="outline"
          size="icon"
          onClick={toggleSidebar}
          className="w-full"
        >
          {isOpen ? <ChevronsLeft size={18} /> : <ChevronsRight size={18} />}
        </Button>
      </div>
    </aside>
  );
}