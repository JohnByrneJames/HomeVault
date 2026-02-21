import { useInventory } from '../hooks/useInventory';
import { DollarSign, Package, Clock } from 'lucide-react';

/**
 * Dashboard page displaying summary statistics and recent activity.
 * Uses real-time data from the inventory hook.
 */
export default function Dashboard() {
    const { stats } = useInventory();

    return (
        <div>
            <h1 className="text-3xl font-bold mb-6 text-gray-800">Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                {/* Total Items Widget */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between transition-transform hover:scale-[1.02]">
                    <div>
                        <h2 className="text-gray-500 text-sm font-medium">Total Items</h2>
                        <p className="text-3xl font-bold mt-2 text-gray-900">{stats.totalItems}</p>
                    </div>
                    <div className="bg-blue-50 p-3 rounded-full text-blue-600">
                        <Package size={24} />
                    </div>
                </div>

                {/* Total Value Widget */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between transition-transform hover:scale-[1.02]">
                    <div>
                        <h2 className="text-gray-500 text-sm font-medium">Total Value</h2>
                        <p className="text-3xl font-bold mt-2 text-gray-900">
                            ${stats.totalValue.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                        </p>
                    </div>
                    <div className="bg-green-50 p-3 rounded-full text-green-600">
                        <DollarSign size={24} />
                    </div>
                </div>

                {/* Recent Count Widget */}
                <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center justify-between transition-transform hover:scale-[1.02]">
                    <div>
                        <h2 className="text-gray-500 text-sm font-medium">Recently Added</h2>
                        <p className="text-3xl font-bold mt-2 text-gray-900">{stats.recentItems.length}</p>
                    </div>
                    <div className="bg-purple-50 p-3 rounded-full text-purple-600">
                        <Clock size={24} />
                    </div>
                </div>
            </div>

            {/* Recent Additions List */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <div className="px-6 py-4 border-b border-gray-100">
                    <h2 className="font-semibold text-lg text-gray-800">Recent Additions</h2>
                </div>
                <div className="p-6">
                    {stats.recentItems.length === 0 ? (
                        <div className="text-center py-8">
                            <p className="text-gray-400">No items added yet.</p>
                        </div>
                    ) : (
                        <ul className="space-y-4">
                            {stats.recentItems.map(item => (
                                <li key={item.id} className="flex justify-between items-center border-b border-gray-50 pb-2 last:border-0 last:pb-0 hover:bg-gray-50 p-2 rounded-lg transition-colors">
                                    <div>
                                        <p className="font-medium text-gray-900">{item.name}</p>
                                        <p className="text-xs text-gray-500">{new Date(item.dateAdded).toLocaleDateString()}</p>
                                    </div>
                                    <span className="font-semibold text-gray-700">${item.price.toFixed(2)}</span>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>
        </div>
    );
}
