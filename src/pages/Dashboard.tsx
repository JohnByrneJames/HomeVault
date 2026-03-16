import { useInventory } from '../hooks/useInventory';
import { DollarSign, Package, Clock, TrendingUp, BarChart3, Activity } from 'lucide-react';

export default function Dashboard() {
    const { stats } = useInventory();

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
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

                {/* Recent Count Widget */}
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl shadow-purple-100/20 border border-white/50 flex items-center justify-between group hover:-translate-y-1 transition-all duration-300 relative overflow-hidden">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-50 rounded-bl-full -z-10 transition-transform group-hover:scale-110"></div>
                    <div>
                        <h2 className="text-gray-500 text-sm font-semibold uppercase tracking-wider">Recently Added</h2>
                        <p className="text-4xl font-black mt-2 text-gray-900">{stats.recentItems.length}</p>
                    </div>
                    <div className="w-14 h-14 bg-gradient-to-br from-purple-500 to-fuchsia-600 rounded-2xl flex items-center justify-center text-white shadow-lg shadow-purple-200 transform group-hover:scale-110 transition-transform">
                        <Clock size={28} />
                    </div>
                </div>
            </div>

            {/* Layout Row 2: Future Graphs & Recent Activity */}
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Future Graph Placeholder */}
                <div className="lg:col-span-2 bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl shadow-gray-200/20 border border-white/50 flex flex-col relative overflow-hidden">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="font-bold text-lg text-gray-800 flex items-center gap-2">
                            <TrendingUp className="text-indigo-500" size={20} />
                            Value Over Time
                        </h2>
                        <div className="px-3 py-1 bg-gray-100 text-gray-600 rounded-lg text-xs font-semibold">Coming Soon</div>
                    </div>
                    <div className="flex-1 bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl border border-gray-200 border-dashed flex items-center justify-center flex-col min-h-[250px]">
                        <BarChart3 className="text-gray-300 mb-3" size={48} />
                        <p className="text-sm text-gray-500 font-medium">Analytics engine placeholder</p>
                    </div>
                </div>

                {/* Recent Additions List */}
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-xl shadow-gray-200/20 border border-white/50 flex flex-col">
                    <div className="flex items-center gap-2 mb-6">
                        <Activity className="text-purple-500" size={20} />
                        <h2 className="font-bold text-lg text-gray-800">Recent Activity</h2>
                    </div>

                    <div className="flex-1">
                        {stats.recentItems.length === 0 ? (
                            <div className="h-full flex flex-col items-center justify-center text-center py-8">
                                <div className="w-12 h-12 bg-gray-50 rounded-full flex items-center justify-center mb-3">
                                    <Package className="text-gray-300" size={24} />
                                </div>
                                <p className="text-gray-500 text-sm font-medium">No items added yet.</p>
                            </div>
                        ) : (
                            <ul className="space-y-3">
                                {stats.recentItems.map(item => (
                                    <li key={item.id} className="group flex justify-between items-center p-3 hover:bg-gradient-to-r hover:from-gray-50 hover:to-white rounded-xl transition-all duration-200 border border-transparent hover:border-gray-100 hover:shadow-sm">
                                        <div className="flex items-center gap-3">
                                            <div className="w-10 h-10 bg-indigo-50 rounded-lg flex items-center justify-center text-indigo-600 transition-colors group-hover:bg-indigo-100 group-hover:text-indigo-700">
                                                <Package size={18} />
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900 group-hover:text-indigo-900 transition-colors truncate max-w-[120px]">{item.name}</p>
                                                <p className="text-xs font-medium text-gray-500">
                                                    {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'Unknown Date'}
                                                </p>
                                            </div>
                                        </div>
                                        <span className="font-extrabold text-gray-700 bg-gray-50 px-2.5 py-1 rounded-lg border border-gray-100 text-sm group-hover:border-indigo-100 group-hover:text-indigo-700 group-hover:bg-indigo-50 transition-colors">
                                            ${item.price.toLocaleString()}
                                        </span>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>
                </div>

            </div>
        </div>
    );
}
