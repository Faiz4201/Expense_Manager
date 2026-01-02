import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { 
  Home, 
  PieChart, 
  Plus, 
  FileText, 
  User, 
  Menu 
} from "lucide-react";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { SidebarContent } from "./SidebarContent";
import { cn } from "@/lib/utils";
import { AddTransactionDialog } from "./AddTransactionDialog";

interface LayoutProps {
  children: ReactNode;
}

export function Layout({ children }: LayoutProps) {
  const [location] = useLocation();

  const navItems = [
    { label: "Records", icon: Home, href: "/" },
    { label: "Chart", icon: PieChart, href: "/chart" },
    { label: "Add", icon: Plus, href: "#", isAction: true },
    { label: "Reports", icon: FileText, href: "/reports" },
    { label: "Me", icon: User, href: "/me" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 flex justify-center">
      {/* Mobile-first container limited to a reasonable width for desktop too */}
      <div className="w-full max-w-md bg-background min-h-screen relative shadow-2xl flex flex-col">
        
        {/* Main Content Area */}
        <main className="flex-1 pb-20 overflow-y-auto scrollbar-none">
          {children}
        </main>

        {/* Bottom Navigation */}
        <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-gray-100 px-2 py-1 z-50 shadow-[0_-5px_20px_rgba(0,0,0,0.03)]">
          <div className="flex justify-between items-end relative">
            {navItems.map((item) => {
              const isActive = location === item.href;
              
              if (item.isAction) {
                return (
                   <div key={item.label} className="flex-1 flex justify-center h-16 relative">
                     <div className="absolute -top-6">
                        <AddTransactionDialog>
                           <button 
                             className="w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-lg shadow-primary/40 flex items-center justify-center hover:scale-105 active:scale-95 transition-all duration-200"
                           >
                             <Plus className="w-7 h-7" />
                           </button>
                        </AddTransactionDialog>
                     </div>
                     <span className="text-[10px] text-gray-400 mt-auto mb-2 font-medium">
                       Add
                     </span>
                   </div>
                );
              }

              return (
                <Link 
                  key={item.label} 
                  href={item.href}
                  className={cn(
                    "flex-1 flex flex-col items-center justify-center py-2 transition-colors duration-200",
                    isActive ? "text-primary-foreground font-bold" : "text-gray-400 hover:text-gray-600"
                  )}
                >
                  <item.icon 
                    className={cn(
                      "w-6 h-6 mb-1",
                      isActive && "fill-current stroke-current text-black" // Visual active state
                    )}
                    strokeWidth={isActive ? 2.5 : 2}
                  />
                  <span className={cn(
                    "text-[10px]",
                    isActive ? "text-black" : "text-gray-400"
                  )}>
                    {item.label}
                  </span>
                </Link>
              );
            })}
          </div>
        </nav>
      </div>
    </div>
  );
}

// Header Component
export function Header({ 
  year, 
  month, 
  income = 0, 
  expense = 0 
}: { 
  year: number; 
  month: number; 
  income: number; 
  expense: number; 
}) {
  return (
    <div className="bg-primary pt-6 pb-2 px-6 sticky top-0 z-40 shadow-sm transition-all duration-300">
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
            <Sheet>
                <SheetTrigger asChild>
                    <button className="p-1 -ml-1 hover:bg-black/5 rounded-full transition-colors">
                        <Menu className="w-6 h-6 text-primary-foreground" />
                    </button>
                </SheetTrigger>
                <SheetContent side="left" className="w-[85%] sm:w-[350px] p-0">
                    <SidebarContent />
                </SheetContent>
            </Sheet>
            
          <div className="flex flex-col">
            <span className="text-sm font-medium text-primary-foreground/70">
              {year}
            </span>
            <div className="flex items-center gap-2 cursor-pointer">
              <span className="text-2xl font-bold text-primary-foreground">
                {month.toString().padStart(2, '0')}
              </span>
              <div className="w-0 h-0 border-l-[5px] border-l-transparent border-t-[6px] border-t-primary-foreground border-r-[5px] border-r-transparent" />
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-end pb-2">
        <div className="flex flex-col">
          <span className="text-xs font-medium text-primary-foreground/70 mb-1">
            Expense
          </span>
          <span className="text-2xl font-bold text-primary-foreground">
            {Math.abs(expense).toFixed(2)}
          </span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-xs font-medium text-primary-foreground/70 mb-1">
            Income
          </span>
          <span className="text-2xl font-bold text-primary-foreground">
            {income.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}
