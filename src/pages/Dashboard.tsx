import { useInventory } from '../hooks/useInventory';
import { DollarSign, Package, TrendingUp, Presentation, Activity } from 'lucide-react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, Legend } from 'recharts';
import { useMemo } from 'react';

export default function Dashboard() {
    const { items, stats } = useInventory();

    // Data Processing for Charts
    const chartData = useMemo(() => {
        // 1. Cumulative Value Over Time
        const sortedItems = [...items].sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
        const rawTimeline = sortedItems.map((item, index, arr) => {
            const cumulativeValue = arr.slice(0, index + 1).reduce((sum, i) => sum + i.price, 0);
            return {
                timestamp: new Date(item.createdAt).getTime(),
                date: new Date(item.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' }),
                value: cumulativeValue
            };
        });

        // Group by end-of-day value to prevent jagged multi-point same-day lines
        const timelineMap = rawTimeline.reduce((acc, curr) => {
            acc[curr.date] = curr; // Last item of the day overwrites, holding ending cumulative value
            return acc;
        }, {} as Record<string, typeof rawTimeline[0]>);
        
        const timelineData = Object.values(timelineMap).sort((a, b) => a.timestamp - b.timestamp);

        // 2. Value by Category
        const categoryMap = items.reduce((acc, item) => {
            const catName = item.category?.name || 'Uncategorized';
            if (!acc[catName]) acc[catName] = 0;
            acc[catName] += item.price;
            return acc;
        }, {} as Record<string, number>);

        const pieData = Object.entries(categoryMap)
            .map(([name, value]) => ({ name, value }))
            .sort((a, b) => b.value - a.value);

        return { timelineData, pieData };
    }, [items]);

    const PIE_COLORS = ['#6366f1', '#10b981', '#8b5cf6', '#f59e0b', '#ec4899', '#0ea5e9'];

    // Custom Tooltip for Timeline
    const CustomTooltipTimeline = ({ active, payload, label }: { active?: boolean; payload?: any[]; label?: string }) => {
        if (active && payload && payload.length) {
            return (
                <div className="bg-white/95 backdrop-blur-sm shadow-xl rounded-xl p-4 border border-indigo-100">
                    <p className="font-bold text-gray-800 mb-1">{label}</p>
                    <p className="font-black text-indigo-600 text-lg">
                        ${payload[0].value.toLocaleString()}
                    </p>
                </div>
            );
        }
        return null;
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500 pb-8">
            <div>
                <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-gray-900 to-gray-600 tracking-tight">Dashboard Overview</h1>
                <p className="text-gray-500 mt-2 font-medium">Welcome back. Here's a summary of your HomeVault.</p>
            </div>

            {/* Core Stats Widgets */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Total Items Widget */}
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl shadow-indigo-100/20 border border-white/50 flex items-center justify-between group hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-50 rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
                    <div>
                        <h2 className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Total Items</h2>
                        <p className="text-4xl font-black mt-2 text-gray-900">{stats.totalItems}</p>
                    </div>
                    <div className="w-14 h-14 bg-gradient-to-br from-indigo-500 to-indigo-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-indigo-200 transform group-hover:rotate-6 transition-transform">
                        <Package size={28} />
                    </div>
                </div>

                {/* Total Value Widget */}
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl shadow-emerald-100/20 border border-white/50 flex items-center justify-between group hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-50 rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
                    <div>
                        <h2 className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Total Value</h2>
                        <p className="text-4xl font-black mt-2 text-gray-900">
                            ${stats.totalValue.toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 0 })}
                        </p>
                    </div>
                    <div className="w-14 h-14 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-emerald-200 transform group-hover:-rotate-6 transition-transform">
                        <DollarSign size={28} />
                    </div>
                </div>

                {/* Most Valuable Category */}
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl shadow-purple-100/20 border border-white/50 flex items-center justify-between group hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
                    <div>
                        <h2 className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Top Category</h2>
                        <p className="text-2xl font-black mt-2 text-gray-900 truncate max-w-[120px]">
                            {chartData.pieData.length > 0 ? chartData.pieData[0].name : '-'}
                        </p>
                    </div>
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-fuchsia-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-purple-200 transform group-hover:scale-110 transition-transform">
                        <TrendingUp size={28} />
                    </div>
                </div>
            </div>

            {/* Layout Row 2: Analytics Graphs */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

                {/* Area Chart: Value Over Time */}
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl shadow-gray-200/20 border border-white/50 flex flex-col relative overflow-hidden">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                            <TrendingUp className="text-indigo-500" size={20} />
                            Vault Growth Over Time
                        </h2>
                    </div>
                    <div className="flex-1 min-h-[300px] w-full">
                        {chartData.timelineData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <AreaChart data={chartData.timelineData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                                    <defs>
                                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                            <stop offset="5%" stopColor="#818cf8" stopOpacity={0.4}/>
                                            <stop offset="95%" stopColor="#818cf8" stopOpacity={0}/>
                                        </linearGradient>
                                    </defs>
                                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                                    <XAxis 
                                        dataKey="date" 
                                        axisLine={false} 
                                        tickLine={false} 
                                        tick={{ fill: '#94a3b8', fontSize: 12 }} 
                                        dy={10}
                                    />
                                    <YAxis 
                                        axisLine={false} 
                                        tickLine={false} 
                                        tick={{ fill: '#94a3b8', fontSize: 12 }}
                                        tickFormatter={(val) => `$${val/1000}k`}
                                    />
                                    <Tooltip content={<CustomTooltipTimeline />} />
                                    <Area 
                                        type="monotone" 
                                        dataKey="value" 
                                        stroke="#6366f1" 
                                        strokeWidth={3}
                                        fillOpacity={1} 
                                        fill="url(#colorValue)" 
                                    />
                                </AreaChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-center py-8">
                                <Activity className="text-gray-300 mb-2" size={32} />
                                <p className="text-gray-500 text-sm font-medium">Add items to visualize growth.</p>
                            </div>
                        )}
                    </div>
                </div>

                {/* Pie Chart: Value Breakdown */}
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl shadow-gray-200/20 border border-white/50 flex flex-col relative overflow-hidden">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                            <Presentation className="text-emerald-500" size={20} />
                            Value Composition
                        </h2>
                    </div>
                    <div className="flex-1 min-h-[300px] w-full mt-[-20px]">
                        {chartData.pieData.length > 0 ? (
                            <ResponsiveContainer width="100%" height="100%">
                                <PieChart>
                                    <Pie
                                        data={chartData.pieData}
                                        cx="50%"
                                        cy="50%"
                                        innerRadius={70}
                                        outerRadius={100}
                                        paddingAngle={5}
                                        dataKey="value"
                                        stroke="none"
                                    >
                                        {chartData.pieData.map((_, index) => (
                                            <Cell key={`cell-${index}`} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                                        ))}
                                    </Pie>
                                    <Tooltip 
                                        formatter={(value: any) => [`$${Number(value).toLocaleString()}`, 'Value']}
                                        contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1), 0 4px 6px -4px rgb(0 0 0 / 0.1)' }}
                                    />
                                    <Legend 
                                        verticalAlign="bottom" 
                                        height={36} 
                                        iconType="circle"
                                        formatter={(value) => (
                                            <span className="text-sm font-semibold text-gray-700 ml-1">{value}</span>
                                        )}
                                    />
                                </PieChart>
                            </ResponsiveContainer>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-center py-8">
                                <Activity className="text-gray-300 mb-2" size={32} />
                                <p className="text-gray-500 text-sm font-medium">Add categorizations to view breakdown.</p>
                            </div>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}
