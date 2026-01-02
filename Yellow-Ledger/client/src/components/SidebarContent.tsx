import { useCategories, useCreateCategory } from "@/hooks/use-categories";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Plus, Coffee, Home, Car, ShoppingBag, Utensils, Zap, Bus, Film, Music, Gift, Heart, Briefcase, DollarSign } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import { Input } from "@/components/ui/input";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

// Map string icon names to Lucide components
export const IconMap: Record<string, any> = {
  "coffee": Coffee,
  "home": Home,
  "car": Car,
  "shopping-bag": ShoppingBag,
  "utensils": Utensils,
  "zap": Zap,
  "bus": Bus,
  "film": Film,
  "music": Music,
  "gift": Gift,
  "heart": Heart,
  "briefcase": Briefcase,
  "dollar-sign": DollarSign
};

export function SidebarContent() {
  const { data: categories, isLoading } = useCategories();
  const { mutate: createCategory, isPending } = useCreateCategory();
  const { toast } = useToast();
  
  const [newCatName, setNewCatName] = useState("");
  const [newCatType, setNewCatType] = useState<"expense" | "income">("expense");
  const [selectedIcon, setSelectedIcon] = useState("coffee");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleCreate = () => {
    if (!newCatName.trim()) return;
    
    createCategory({
      name: newCatName,
      type: newCatType,
      icon: selectedIcon,
      color: "#FFD700" // Default color, could add picker later
    }, {
      onSuccess: () => {
        setIsDialogOpen(false);
        setNewCatName("");
        toast({ title: "Category Created" });
      }
    });
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="p-6 bg-primary">
        <h2 className="text-xl font-bold text-primary-foreground">Categories</h2>
        <p className="text-sm text-primary-foreground/70 mt-1">Manage your spending types</p>
      </div>

      <ScrollArea className="flex-1 py-4">
        {isLoading ? (
          <div className="p-4 text-center text-gray-400">Loading...</div>
        ) : (
          <div className="space-y-6">
            <div>
              <h3 className="px-6 text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Expense</h3>
              <div className="space-y-1">
                {categories?.filter(c => c.type === 'expense').map((category) => {
                  const Icon = IconMap[category.icon] || Coffee;
                  return (
                    <div key={category.id} className="flex items-center px-6 py-3 hover:bg-gray-50 transition-colors">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-4">
                        <Icon className="w-4 h-4 text-gray-600" />
                      </div>
                      <span className="font-medium text-gray-700">{category.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div>
              <h3 className="px-6 text-xs font-bold text-gray-400 uppercase tracking-wider mb-3">Income</h3>
              <div className="space-y-1">
                {categories?.filter(c => c.type === 'income').map((category) => {
                  const Icon = IconMap[category.icon] || DollarSign;
                  return (
                    <div key={category.id} className="flex items-center px-6 py-3 hover:bg-gray-50 transition-colors">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center mr-4">
                        <Icon className="w-4 h-4 text-gray-600" />
                      </div>
                      <span className="font-medium text-gray-700">{category.name}</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </ScrollArea>

      <div className="p-4 border-t border-gray-100">
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogTrigger asChild>
            <Button className="w-full bg-primary text-black hover:bg-primary/90 font-bold rounded-xl py-6 shadow-md hover:shadow-lg transition-all">
              <Plus className="w-5 h-5 mr-2" /> Add New Category
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>New Category</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div className="flex gap-2">
                <Button 
                    variant={newCatType === 'expense' ? 'default' : 'outline'}
                    onClick={() => setNewCatType('expense')}
                    className={cn("flex-1", newCatType === 'expense' ? "bg-red-100 text-red-600 hover:bg-red-200 border-red-200" : "")}
                >
                    Expense
                </Button>
                <Button 
                    variant={newCatType === 'income' ? 'default' : 'outline'}
                    onClick={() => setNewCatType('income')}
                    className={cn("flex-1", newCatType === 'income' ? "bg-green-100 text-green-600 hover:bg-green-200 border-green-200" : "")}
                >
                    Income
                </Button>
              </div>

              <div>
                <Input 
                  placeholder="Category Name" 
                  value={newCatName}
                  onChange={(e) => setNewCatName(e.target.value)}
                  className="rounded-xl border-2 border-gray-100 focus-visible:ring-primary"
                />
              </div>

              <div>
                <p className="text-sm text-gray-500 mb-2">Select Icon</p>
                <div className="grid grid-cols-6 gap-2">
                    {Object.keys(IconMap).map((iconName) => {
                        const Icon = IconMap[iconName];
                        return (
                            <button
                                key={iconName}
                                onClick={() => setSelectedIcon(iconName)}
                                className={cn(
                                    "p-2 rounded-lg flex items-center justify-center transition-all",
                                    selectedIcon === iconName ? "bg-primary text-black ring-2 ring-primary ring-offset-2" : "bg-gray-100 text-gray-400 hover:bg-gray-200"
                                )}
                            >
                                <Icon className="w-5 h-5" />
                            </button>
                        )
                    })}
                </div>
              </div>

              <Button 
                onClick={handleCreate} 
                disabled={isPending}
                className="w-full bg-primary text-black hover:bg-primary/90 font-bold py-6 rounded-xl mt-4"
              >
                {isPending ? "Creating..." : "Save Category"}
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
