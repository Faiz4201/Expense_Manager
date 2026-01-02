import { Layout, Header } from "@/components/Layout";
import { useTransactions, useTransactionSummary, useDeleteTransaction } from "@/hooks/use-transactions";
import { format, parseISO, isToday, isYesterday } from "date-fns";
import { cn } from "@/lib/utils";
import { IconMap } from "@/components/SidebarContent";
import { Coffee, Trash2 } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";

export default function Home() {
  const currentYear = new Date().getFullYear();
  const currentMonth = new Date().getMonth() + 1; // 1-12

  const { data: summary } = useTransactionSummary({ 
      year: currentYear.toString(), 
      month: currentMonth.toString() 
  });
  
  const { data: transactions, isLoading } = useTransactions({ 
      year: currentYear.toString(), 
      month: currentMonth.toString() 
  });
  
  const { mutate: deleteTx } = useDeleteTransaction();
  const { toast } = useToast();

  // Group by date
  const groupedTransactions = transactions?.reduce((acc, tx) => {
    const dateKey = format(parseISO(tx.date as unknown as string), 'yyyy-MM-dd');
    if (!acc[dateKey]) {
      acc[dateKey] = {
        date: tx.date,
        items: [],
        totalIncome: 0,
        totalExpense: 0
      };
    }
    acc[dateKey].items.push(tx);
    
    const amt = Number(tx.amount);
    if (tx.type === 'income') acc[dateKey].totalIncome += amt;
    else acc[dateKey].totalExpense += amt;
    
    return acc;
  }, {} as Record<string, any>);

  // Sort dates descending
  const sortedDates = Object.keys(groupedTransactions || {}).sort((a, b) => 
    new Date(b).getTime() - new Date(a).getTime()
  );

  return (
    <Layout>
      <Header 
        year={currentYear}
        month={currentMonth}
        income={summary?.income || 0}
        expense={summary?.expense || 0}
      />
      
      <div className="pb-8">
        {isLoading && (
            <div className="flex justify-center p-8">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
            </div>
        )}

        {!isLoading && sortedDates.length === 0 && (
            <div className="flex flex-col items-center justify-center py-20 opacity-50">
                <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                    <Coffee className="w-8 h-8 text-gray-400" />
                </div>
                <p>No records this month</p>
            </div>
        )}

        {sortedDates.map((dateKey) => {
          const group = groupedTransactions[dateKey];
          const dateObj = parseISO(group.items[0].date);
          
          let dayLabel = format(dateObj, "dd");
          let weekdayLabel = format(dateObj, "EEE");
          
          if (isToday(dateObj)) {
            weekdayLabel = "Today";
          } else if (isYesterday(dateObj)) {
            weekdayLabel = "Yesterday";
          }

          return (
            <div key={dateKey} className="mb-2">
              {/* Daily Summary Header */}
              <div className="px-6 py-2 bg-white flex justify-between items-center text-xs text-gray-400 border-b border-gray-50 sticky top-[125px] z-10 shadow-sm/50">
                <div className="flex gap-2">
                    <span className="font-bold text-gray-700">{format(dateObj, "MM/dd")}</span>
                    <span>{weekdayLabel}</span>
                </div>
                <div className="flex gap-4">
                    {group.totalIncome > 0 && (
                        <span className="text-gray-500">Income: {group.totalIncome.toFixed(2)}</span>
                    )}
                    {group.totalExpense > 0 && (
                        <span className="text-gray-500">Expense: -{group.totalExpense.toFixed(2)}</span>
                    )}
                </div>
              </div>

              {/* Transactions List */}
              <div className="bg-white">
                {group.items.map((tx: any) => {
                   const Icon = IconMap[tx.category.icon] || Coffee;
                   
                   return (
                       <TransactionItem 
                         key={tx.id} 
                         tx={tx} 
                         Icon={Icon} 
                         onDelete={() => {
                            if (confirm("Delete this transaction?")) {
                                deleteTx(tx.id);
                                toast({ title: "Deleted" });
                            }
                         }} 
                       />
                   );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </Layout>
  );
}

function TransactionItem({ tx, Icon, onDelete }: { tx: any, Icon: any, onDelete: () => void }) {
    const [isHovered, setIsHovered] = useState(false);

    return (
        <div 
            className="flex items-center px-6 py-4 hover:bg-gray-50 transition-colors group relative cursor-pointer"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center mr-4 shrink-0">
                <Icon className="w-5 h-5 text-gray-600" />
            </div>
            
            <div className="flex-1 min-w-0 mr-4">
                <h3 className="font-medium text-gray-900 truncate">{tx.category.name}</h3>
                {tx.note && <p className="text-xs text-gray-400 truncate">{tx.note}</p>}
            </div>
            
            <div className="font-bold text-right shrink-0">
                <span className={cn(
                    "text-base",
                    tx.type === 'expense' ? "text-red-500" : "text-green-600"
                )}>
                    {tx.type === 'expense' ? "-" : ""}{Number(tx.amount).toFixed(2)}
                </span>
            </div>

            {/* Quick delete action visible on hover for desktop, could add swipe for mobile */}
            {isHovered && (
                <button 
                    onClick={(e) => { e.stopPropagation(); onDelete(); }}
                    className="absolute right-2 bg-white p-2 shadow-md rounded-full text-red-500 border border-red-100 hover:bg-red-50"
                >
                    <Trash2 className="w-4 h-4" />
                </button>
            )}
        </div>
    );
}
