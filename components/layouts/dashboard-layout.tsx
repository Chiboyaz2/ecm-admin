"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown, BellRing, User, ShoppingCart, Search } from "lucide-react";
import Sidebar from "./sidebar";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { useTheme } from "next-themes";
import { ThemeToggle } from "@/components/theme-toggle";

interface DashboardLayoutProps {
  children: React.ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);
  const [isMobile, setIsMobile] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const checkScreenSize = () => {
      setIsMobile(window.innerWidth < 1024);
      if (window.innerWidth < 1024) {
        setIsSidebarOpen(false);
      } else {
        setIsSidebarOpen(true);
      }
    };

    // Initial check
    checkScreenSize();
    
    // Add event listener
    window.addEventListener("resize", checkScreenSize);
    
    // Cleanup
    return () => window.removeEventListener("resize", checkScreenSize);
  }, []);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  // Close sidebar when navigating on mobile
  useEffect(() => {
    if (isMobile) {
      setIsSidebarOpen(false);
    }
  }, [pathname, isMobile]);

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <Sidebar isOpen={isSidebarOpen} toggleSidebar={toggleSidebar} />

      {/* Main Content */}
      <div className={cn(
        "flex flex-col flex-1 overflow-hidden transition-all duration-200 ease-in-out",
        isSidebarOpen ? "lg:ml-64" : ""
      )}>
        {/* Header */}
        <header className="h-16 flex items-center justify-between px-4 lg:px-6 border-b bg-card">
          <div className="flex items-center gap-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={toggleSidebar}
              className="lg:hidden"
            >
              {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
            </Button>
            <div className="relative w-64 md:w-80">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Search..." 
                className="pl-8 bg-background" 
              />
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ThemeToggle />
            
            <Popover>
              <PopoverTrigger asChild>
                <Button variant="outline" size="icon" className="relative">
                  <BellRing size={18} />
                  <Badge className="absolute -top-1 -right-1 h-5 w-5 p-0 flex items-center justify-center bg-pink-600">3</Badge>
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-80 mr-4">
                <div className="space-y-2">
                  <h4 className="font-medium text-sm">Notifications</h4>
                  <div className="border-b pb-2">
                    <p className="text-sm text-muted-foreground">Recent notifications will appear here</p>
                  </div>
                  <div className="space-y-2 pt-1">
                    <div className="text-sm p-2 rounded-md hover:bg-accent cursor-pointer">
                      <div className="font-medium">New order received</div>
                      <div className="text-xs text-muted-foreground">5 minutes ago</div>
                    </div>
                    <div className="text-sm p-2 rounded-md hover:bg-accent cursor-pointer">
                      <div className="font-medium">Low stock alert</div>
                      <div className="text-xs text-muted-foreground">30 minutes ago</div>
                    </div>
                    <div className="text-sm p-2 rounded-md hover:bg-accent cursor-pointer">
                      <div className="font-medium">Payment processed successfully</div>
                      <div className="text-xs text-muted-foreground">2 hours ago</div>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm" className="w-full mt-2">
                    View all notifications
                  </Button>
                </div>
              </PopoverContent>
            </Popover>

            <Popover>
              <PopoverTrigger asChild>
                <Button variant="ghost" size="sm" className="gap-2">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src="https://images.pexels.com/photos/5384445/pexels-photo-5384445.jpeg" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                  <div className="flex flex-col items-start text-sm">
                    <span className="font-medium">John Doe</span>
                  </div>
                  <ChevronDown size={16} />
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-56 mr-4">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 pb-2 border-b">
                    <Avatar className="h-8 w-8">
                      <AvatarImage src="https://images.pexels.com/photos/5384445/pexels-photo-5384445.jpeg" />
                      <AvatarFallback>JD</AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium text-sm">John Doe</div>
                      <div className="text-xs text-muted-foreground">Store Admin</div>
                    </div>
                  </div>
                  <div className="space-y-1 pt-1">
                    <Button variant="ghost" className="w-full justify-start h-8 px-2 text-sm">
                      Profile Settings
                    </Button>
                    <Button variant="ghost" className="w-full justify-start h-8 px-2 text-sm">
                      Store Settings
                    </Button>
                    <Button variant="ghost" className="w-full justify-start h-8 px-2 text-sm">
                      Billing
                    </Button>
                    <Button variant="ghost" className="w-full justify-start h-8 px-2 text-sm text-red-500 hover:text-red-600 hover:bg-red-50">
                      Log Out
                    </Button>
                  </div>
                </div>
              </PopoverContent>
            </Popover>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto p-4 lg:p-6 bg-muted/30">{children}</main>
        
        {/* Status Bar */}
        <div className="h-10 flex items-center justify-between px-4 lg:px-6 bg-card border-t text-sm">
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1">
              <ShoppingCart size={14} className="text-muted-foreground" />
              <span>
                <span className="font-medium">2</span> pending orders
              </span>
            </div>
            <div className="h-4 w-px bg-border"></div>
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 rounded-full bg-amber-500"></span>
              <span>
                <span className="font-medium">1</span> low stock item
              </span>
            </div>
          </div>
          <div className="text-muted-foreground">
            © 2025 Commerce Hub. All rights reserved.
          </div>
        </div>
      </div>
    </div>
  );
}