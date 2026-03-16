import { useParams, useNavigate } from 'react-router-dom';
import { useInventory } from '../hooks/useInventory';
import { PackageOpen, ArrowLeft, Calendar, Tag, DollarSign, Edit2, Trash2, Camera, Hash, Info, FileText } from 'lucide-react';
import { useState, useEffect } from 'react';
import type { InventoryItem } from '../types';
import InventoryForm from '../components/InventoryForm';

export default function ItemDetails() {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { items, deleteItem, updateItem, isLoading } = useInventory();
    const [item, setItem] = useState<InventoryItem | null>(null);
    const [isEditModalOpen, setIsEditModalOpen] = useState(false);

    useEffect(() => {
        if (!isLoading) {
            const foundItem = items.find(i => i.id === id);
            setItem(foundItem || null);
        }
    }, [id, items, isLoading]);

    if (isLoading) {
        return (
            <div className="flex h-64 items-center justify-center">
                <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    if (!item) {
        return (
            <div className="flex flex-col items-center justify-center p-12 bg-white/80 rounded-2xl shadow-sm border border-gray-100 min-h-[400px]">
                <PackageOpen size={64} className="text-gray-300 mb-4" />
                <h2 className="text-2xl font-bold text-gray-900 mb-2">Item Not Found</h2>
                <p className="text-gray-500 mb-6">The item you are looking for does not exist or has been removed.</p>
                <button
                    onClick={() => navigate('/inventory')}
                    className="flex items-center gap-2 bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition-colors"
                >
                    <ArrowLeft size={18} />
                    Back to Inventory
                </button>
            </div>
        );
    }

    const handleDelete = () => {
        if (confirm('Are you sure you want to delete this item?')) {
            deleteItem(item.id);
            navigate('/inventory');
        }
    };

    const handleEditSubmit = (updatedData: Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>) => {
        updateItem(item.id, updatedData);
    };

    return (
        <div className="animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl mx-auto space-y-6">

            {/* Header / Nav */}
            <div className="flex items-center justify-between">
                <button
                    onClick={() => navigate('/inventory')}
                    className="flex items-center gap-2 text-gray-500 hover:text-indigo-600 font-medium transition-colors group"
                >
                    <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
                    Back to Inventory
                </button>

                <div className="flex gap-3">
                    <button
                        onClick={() => setIsEditModalOpen(true)}
                        className="flex items-center gap-2 bg-white text-gray-600 px-4 py-2.5 rounded-xl font-semibold border border-gray-200 hover:border-indigo-200 hover:text-indigo-600 shadow-sm transition-all group"
                    >
                        <Edit2 size={18} className="transition-transform group-hover:scale-110" />
                        Edit Item
                    </button>
                    <button
                        onClick={handleDelete}
                        className="flex items-center gap-2 bg-white text-red-600 px-4 py-2.5 rounded-xl font-semibold border border-red-100 hover:bg-red-50 shadow-sm transition-all group"
                    >
                        <Trash2 size={18} className="transition-transform group-hover:scale-110" />
                        Delete
                    </button>
                </div>
            </div>

            {/* Profile Card */}
            <div className="bg-white/90 backdrop-blur-md rounded-3xl shadow-xl shadow-indigo-100/20 border border-white overflow-hidden">

                {/* Clean, Non-Distracting Top Header */}
                <div className="h-32 bg-gray-50 border-b border-gray-100 relative">
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-100 to-indigo-50/30"></div>
                </div>

                <div className="px-8 pb-8 relative">
                    <div className="flex flex-col md:flex-row gap-8 items-start md:items-end -mt-16 mb-8">

                        {/* Image Display */}
                        <div className="w-40 h-40 bg-white rounded-3xl shadow-xl p-2 z-10">
                            {item.imageUrl ? (
                                <img
                                    src={`http://localhost:3000${item.imageUrl}`}
                                    alt={item.name}
                                    className="w-full h-full object-cover rounded-2xl bg-gray-50"
                                    onError={(e) => {
                                        // Fallback if image fails to load
                                        (e.target as HTMLImageElement).style.display = 'none';
                                        (e.target as HTMLImageElement).nextElementSibling?.classList.remove('hidden');
                                    }}
                                />
                            ) : (
                                <div className="w-full h-full bg-gray-50 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-gray-200 text-gray-400">
                                    <Camera size={32} className="mb-2 opacity-50" />
                                    <span className="text-xs font-semibold">No Image</span>
                                </div>
                            )}
                            {/* Hidden fallback for when img src fails */}
                            {item.imageUrl && (
                                <div className="hidden w-full h-full bg-gray-50 rounded-2xl flex flex-col items-center justify-center border-2 border-dashed border-red-100 text-red-400">
                                    <Camera size={32} className="mb-2 opacity-50" />
                                    <span className="text-xs font-semibold px-2 text-center leading-tight">Image Missing</span>
                                </div>
                            )}
                        </div>

                        <div className="flex-1 pb-2">
                            <h1 className="text-4xl md:text-5xl font-black text-gray-900 tracking-tight leading-tight">{item.name}</h1>
                            <div className="flex flex-wrap items-center gap-4 mt-3 text-gray-500 font-medium">
                                <span className={`flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold ${item.condition === 'New' ? 'bg-emerald-100 text-emerald-700' :
                                        item.condition === 'Excellent' ? 'bg-blue-100 text-blue-700' :
                                            item.condition === 'Good' ? 'bg-indigo-100 text-indigo-700' :
                                                item.condition === 'Fair' ? 'bg-orange-100 text-orange-700' :
                                                    item.condition === 'Poor' ? 'bg-red-100 text-red-700' :
                                                        'bg-gray-100 text-gray-700'
                                    }`}>
                                    <Tag size={12} />
                                    {item.condition || 'New'}
                                </span>
                                {item.purchaseDate && (
                                    <span className="flex items-center gap-1.5">
                                        <Calendar size={16} className="text-purple-400" />
                                        Purchased {new Date(item.purchaseDate).toLocaleDateString()}
                                    </span>
                                )}
                            </div>
                        </div>

                        <div className="pb-2 flex flex-col items-end gap-2">
                            <div className="bg-emerald-50 border border-emerald-100 text-emerald-700 px-6 py-3 rounded-2xl flex items-center gap-2 shadow-sm">
                                <DollarSign size={24} className="text-emerald-500" />
                                <span className="text-3xl font-black">${item.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span>
                            </div>
                            {item.estimatedValue && item.estimatedValue !== item.price && (
                                <div className="text-sm font-semibold text-gray-500 flex items-center gap-1 bg-gray-50 px-3 py-1.5 rounded-lg border border-gray-100">
                                    Current Value: ${item.estimatedValue.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-10 border-t border-gray-100 pt-10">
                        {/* Main Info Column */}
                        <div className="md:col-span-2 space-y-8">

                            {/* Notes Section */}
                            <div>
                                <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
                                    <FileText className="text-indigo-400" size={20} />
                                    Notes
                                </h3>
                                <div className="bg-gray-50/50 rounded-2xl p-6 border border-gray-100 shadow-sm min-h-[120px]">
                                    {item.notes ? (
                                        <p className="text-gray-700 leading-relaxed text-[15px] whitespace-pre-wrap">{item.notes}</p>
                                    ) : (
                                        <p className="text-gray-400 italic">No notes provided for this item.</p>
                                    )}
                                </div>
                            </div>

                            {/* Insurance & Tracking Cards */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                <div className="bg-white border text-left border-gray-200 p-5 rounded-2xl shadow-sm">
                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                                        <Hash size={14} /> Serial Number
                                    </p>
                                    <p className="font-mono text-gray-900 font-medium">
                                        {item.serialNumber || <span className="text-gray-300 italic font-sans font-normal">Not recorded</span>}
                                    </p>
                                </div>
                                <div className="bg-white border text-left border-gray-200 p-5 rounded-2xl shadow-sm">
                                    <p className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                                        <Tag size={14} /> Purchase Location
                                    </p>
                                    <p className="text-gray-900 font-medium">
                                        {item.purchaseLocation || <span className="text-gray-300 italic font-normal">Not recorded</span>}
                                    </p>
                                </div>
                                <div className="bg-orange-50/50 border text-left border-orange-100 p-5 rounded-2xl shadow-sm sm:col-span-2">
                                    <p className="text-xs font-bold text-orange-600 uppercase tracking-widest mb-1 flex items-center gap-1.5">
                                        <Info size={14} /> Warranty Expiration
                                    </p>
                                    <p className="text-orange-900 font-medium">
                                        {item.warrantyExpiry
                                            ? new Date(item.warrantyExpiry).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
                                            : <span className="text-orange-300 italic font-normal">Not recorded</span>}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Sidebar Column */}
                        <div className="space-y-6">
                            <div className="bg-gradient-to-br from-indigo-50/50 to-purple-50/50 rounded-2xl p-6 border border-indigo-100/50 shadow-sm">
                                <h3 className="text-sm font-black text-indigo-900 uppercase tracking-wider mb-5">System Metadata</h3>
                                <ul className="space-y-4">
                                    <li className="flex flex-col gap-1 pb-4 border-b border-indigo-100/50">
                                        <span className="text-indigo-400 text-xs font-bold uppercase tracking-widest">Record ID</span>
                                        <span className="text-gray-900 font-mono text-xs break-all" title={item.id}>{item.id}</span>
                                    </li>
                                    <li className="flex justify-between items-center pb-4 border-b border-indigo-100/50">
                                        <span className="text-indigo-400 text-xs font-bold uppercase tracking-widest">Added On</span>
                                        <span className="text-gray-900 font-medium text-sm">{new Date(item.createdAt).toLocaleDateString()}</span>
                                    </li>
                                    <li className="flex justify-between items-center">
                                        <span className="text-indigo-400 text-xs font-bold uppercase tracking-widest">Last Updated</span>
                                        <span className="text-gray-900 font-medium text-sm">{new Date(item.updatedAt).toLocaleDateString()}</span>
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <InventoryForm
                isOpen={isEditModalOpen}
                onClose={() => setIsEditModalOpen(false)}
                onSubmit={handleEditSubmit}
                initialData={item}
                title="Edit Item Details"
            />
        </div>
    );
}
