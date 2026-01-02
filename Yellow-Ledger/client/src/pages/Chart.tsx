import { Layout } from "@/components/Layout";
import { useTransactionSummary, useTransactions } from "@/hooks/use-transactions";
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, Tooltip } from "recharts";
import { useState } from "react";
import { cn } from "@/lib/utils";

const COLORS = ['#FFD700', '#FF8042', '#00C49F', '#0088FE', '#FFBB28', '#8884d8'];

export default function ChartPage() {
    const currentYear = new Date().getFullYear();
    const currentMonth = new Date().getMonth() + 1;
    const [type, setType] = useState<"expense" | "income">("expense");

    const { data: summary } = useTransactionSummary({
        year: currentYear.toString(),
        month: currentMonth.toString()
    });

    const { data: transactions } = useTransactions({
        year: currentYear.toString(),
        month: currentMonth.toString()
    });

    const filteredTx = transactions?.filter(t => t.type === type) || [];
    
    // Group by category for pie chart
    const categoryData = filteredTx.reduce((acc, tx) => {
        const catName = tx.category?.name || "Uncategorized";
        if (!acc[catName]) acc[catName] = 0;
        acc[catName] += Number(tx.amount);
        return acc;
    }, {} as Record<string, number>);

    const pieData = Object.entries(categoryData)
        .map(([name, value]) => ({ name, value }))
        .sort((a, b) => b.value - a.value);

    const total = type === 'expense' ? Math.abs(summary?.expense || 0) : summary?.income || 0;

    return (
        <Layout>
            <div className="bg-primary p-6 pb-8">
                <h1 className="text-xl font-bold text-black mb-4">Analysis</h1>
                <div className="flex bg-black/10 p-1 rounded-lg w-fit">
                    <button 
                        onClick={() => setType("expense")}
                        className={cn(
                            "px-6 py-1.5 rounded-md text-sm font-bold transition-all",
                            type === "expense" ? "bg-white text-black shadow-sm" : "text-black/60"
                        )}
                    >
                        Expense
                    </button>
                    <button 
                        onClick={() => setType("income")}
                        className={cn(
                            "px-6 py-1.5 rounded-md text-sm font-bold transition-all",
                            type === "income" ? "bg-white text-black shadow-sm" : "text-black/60"
                        )}
                    >
                        Income
                    </button>
                </div>
            </div>

            <div className="px-6 py-8">
                <div className="mb-2 text-sm text-gray-500 font-medium">Total {type === 'expense' ? 'Spending' : 'Income'}</div>
                <div className="text-3xl font-bold mb-8">
                    {total.toLocaleString('en-US', { style: 'currency', currency: 'USD' })}
                </div>

                {pieData.length > 0 ? (
                    <div className="h-64 w-full relative mb-8">
                        <ResponsiveContainer width="100%" height="100%">
                            <PieChart>
                                <Pie
                                    data={pieData}
                                    cx="50%"
                                    cy="50%"
                                    innerRadius={60}
                                    outerRadius={80}
                                    paddingAngle={5}
                                    dataKey="value"
                                >
                                    {pieData.map((entry, index) => (
                                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} stroke="none" />
                                    ))}
                                </Pie>
                                <Tooltip />
                            </PieChart>
                        </ResponsiveContainer>
                        {/* Center text for Donut Chart */}
                        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                            <span className="text-xs font-bold text-gray-400">
                                {Math.round((pieData[0].value / total) * 100)}%
                                <br />Top
                            </span>
                        </div>
                    </div>
                ) : (
                    <div className="h-64 w-full flex items-center justify-center bg-gray-50 rounded-2xl mb-8">
                        <span className="text-gray-400">No data available</span>
                    </div>
                )}

                <div className="space-y-4">
                    {pieData.map((item, idx) => (
                        <div key={item.name} className="flex items-center justify-between">
                            <div className="flex items-center gap-3">
                                <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }} />
                                <span className="font-medium text-gray-700">{item.name}</span>
                            </div>
                            <div className="flex items-center gap-4">
                                <span className="text-gray-900 font-bold">${item.value.toFixed(2)}</span>
                                <span className="text-xs text-gray-400 w-8 text-right">
                                    {Math.round((item.value / total) * 100)}%
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </Layout>
    );
}
