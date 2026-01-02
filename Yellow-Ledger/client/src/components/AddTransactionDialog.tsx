import { ReactNode, useState } from "react";
import { Drawer, DrawerContent, DrawerTrigger, DrawerTitle, DrawerHeader } from "@/components/ui/drawer";
import { useCategories } from "@/hooks/use-categories";
import { useCreateTransaction } from "@/hooks/use-transactions";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { format } from "date-fns";
import { CalendarIcon, Keyboard } from "lucide-react";
import { IconMap } from "./SidebarContent";

export function AddTransactionDialog({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [amount, setAmount] = useState("");
  const [note, setNote] = useState("");
  const [date, setDate] = useState<Date>(new Date());
  const [type, setType] = useState<"expense" | "income">("expense");
  const [selectedCategoryId, setSelectedCategoryId] = useState<number | null>(null);

  const { data: categories } = useCategories();
  const { mutate: createTransaction, isPending } = useCreateTransaction();
  const { toast } = useToast();

  const handleSave = () => {
    if (!amount || !selectedCategoryId) {
      toast({ title: "Please enter amount and category", variant: "destructive" });
      return;
    }

    createTransaction({
      amount: amount, // String is fine, schema handles it
      type,
      categoryId: selectedCategoryId,
      date: date.toISOString(),
      note: note || undefined
    }, {
      onSuccess: () => {
        setOpen(false);
        setAmount("");
        setNote("");
        setDate(new Date());
        setSelectedCategoryId(null);
        toast({ title: "Transaction added" });
      },
      onError: () => {
        toast({ title: "Failed to add transaction", variant: "destructive" });
      }
    });
  };

  const filteredCategories = categories?.filter(c => c.type === type);

  // Keypad numbers for a financial app feel
  const appendNumber = (num: string) => {
      if (num === '.' && amount.includes('.')) return;
      // Limit decimal places to 2
      if (amount.includes('.') && amount.split('.')[1].length >= 2) return;
      setAmount(prev => prev + num);
  };

  const backspace = () => {
      setAmount(prev => prev.slice(0, -1));
  };

  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerTrigger asChild>
        {children}
      </DrawerTrigger>
      <DrawerContent className="h-[95vh] rounded-t-[20px] bg-background">
        <DrawerHeader className="text-left sr-only">
            <DrawerTitle>Add Transaction</DrawerTitle>
        </DrawerHeader>
        
        <div className="flex flex-col h-full">
          {/* Top Switcher */}
          <div className="flex p-4 gap-4 bg-primary rounded-t-[20px]">
            <button 
              onClick={() => setType("expense")}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-bold transition-all",
                type === "expense" ? "bg-black text-primary" : "text-black/60 hover:text-black"
              )}
            >
              Expense
            </button>
            <button 
              onClick={() => setType("income")}
              className={cn(
                "px-6 py-2 rounded-full text-sm font-bold transition-all",
                type === "income" ? "bg-black text-primary" : "text-black/60 hover:text-black"
              )}
            >
              Income
            </button>
          </div>

          {/* Amount Display & Inputs */}
          <div className="bg-primary px-6 pb-8 pt-2">
            <div className="flex flex-col items-end">
                <span className="text-sm font-medium opacity-60 mb-1">Amount</span>
                <div className="text-5xl font-bold tracking-tight">
                    <span className="text-3xl opacity-50 mr-2">$</span>
                    {amount || "0"}
                </div>
            </div>
            
            <div className="mt-6 flex gap-3">
                <Popover>
                    <PopoverTrigger asChild>
                        <Button variant="outline" className="bg-white/20 border-0 hover:bg-white/30 text-black rounded-lg h-10 px-3">
                            <CalendarIcon className="w-4 h-4 mr-2" />
                            {format(date, "MMM dd")}
                        </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0" align="start">
                        <Calendar mode="single" selected={date} onSelect={(d) => d && setDate(d)} initialFocus />
                    </PopoverContent>
                </Popover>

                <Input 
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                    placeholder="Add a note..."
                    className="bg-white/20 border-0 placeholder:text-black/40 text-black focus-visible:ring-black/20"
                />
            </div>
          </div>

          {/* Category Grid */}
          <div className="flex-1 overflow-y-auto p-4">
            <div className="grid grid-cols-4 gap-4">
              {filteredCategories?.map(cat => {
                const Icon = IconMap[cat.icon] || Keyboard;
                const isSelected = selectedCategoryId === cat.id;
                return (
                  <button 
                    key={cat.id} 
                    onClick={() => setSelectedCategoryId(cat.id)}
                    className="flex flex-col items-center gap-2 group"
                  >
                    <div className={cn(
                      "w-12 h-12 rounded-full flex items-center justify-center transition-all duration-200 shadow-sm",
                      isSelected ? "bg-primary text-black scale-110 shadow-md" : "bg-gray-100 text-gray-500 group-hover:bg-gray-200"
                    )}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <span className={cn(
                        "text-xs font-medium truncate w-full text-center",
                        isSelected ? "text-black" : "text-gray-400"
                    )}>{cat.name}</span>
                  </button>
                );
              })}
              
              {/* Add category shortcut */}
              <button className="flex flex-col items-center gap-2 group opacity-50">
                    <div className="w-12 h-12 rounded-full flex items-center justify-center bg-gray-50 border-2 border-dashed border-gray-300">
                      <Keyboard className="w-5 h-5 text-gray-400" />
                    </div>
                    <span className="text-xs font-medium text-gray-400">Edit</span>
              </button>
            </div>
          </div>

          {/* Custom Numpad */}
          <div className="bg-gray-50 p-2 grid grid-cols-4 gap-2 h-[35%] min-h-[250px] border-t border-gray-100">
              <div className="col-span-3 grid grid-cols-3 gap-2">
                  {[1,2,3,4,5,6,7,8,9].map(num => (
                      <button 
                        key={num} 
                        onClick={() => appendNumber(num.toString())}
                        className="bg-white rounded-lg shadow-sm text-xl font-semibold hover:bg-gray-50 active:scale-95 transition-transform"
                      >
                          {num}
                      </button>
                  ))}
                  <button onClick={() => appendNumber(".")} className="bg-white rounded-lg shadow-sm text-xl font-semibold hover:bg-gray-50">.</button>
                  <button onClick={() => appendNumber("0")} className="bg-white rounded-lg shadow-sm text-xl font-semibold hover:bg-gray-50">0</button>
                  <button onClick={backspace} className="bg-white rounded-lg shadow-sm flex items-center justify-center hover:bg-gray-50">←</button>
              </div>
              <div className="col-span-1">
                  <Button 
                    onClick={handleSave} 
                    disabled={isPending || !amount || !selectedCategoryId}
                    className="w-full h-full bg-primary text-black hover:bg-primary/90 rounded-lg shadow-md font-bold text-lg"
                  >
                      {isPending ? "..." : "OK"}
                  </Button>
              </div>
          </div>
        </div>
      </DrawerContent>
    </Drawer>
  );
}
