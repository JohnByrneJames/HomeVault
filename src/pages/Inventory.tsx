import { useState } from 'react';
import { useInventory } from '../hooks/useInventory';
import InventoryForm from '../components/InventoryForm';
import type { InventoryItem } from '../types';
import { Link } from 'react-router-dom';
import { Plus, Search, Edit2, Trash2, PackageOpen } from 'lucide-react';

/**
 * Inventory page component displaying the list of verified items.
 * Provides search functionality and access to Add/Edit/Delete operations.
 */
export default function Inventory() {
    const { items, addItem, updateItem, deleteItem } = useInventory();
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [editingItem, setEditingItem] = useState<InventoryItem | null>(null);
    const [searchTerm, setSearchTerm] = useState('');

    const handleAdd = () => {
        setEditingItem(null);
        setIsFormOpen(true);
    };

    const handleEdit = (item: InventoryItem) => {
        setEditingItem(item);
        setIsFormOpen(true);
    };

    const handleDelete = (id: string) => {
        if (confirm('Are you sure you want to delete this item?')) {
            deleteItem(id);
        }
    };

    const handleFormSubmit = (formData: Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>) => {
        if (editingItem) {
            updateItem(editingItem.id, formData);
        } else {
            addItem(formData);
        }
        setIsFormOpen(false);
    };

    const filteredItems = items.filter(item =>
        item.name.toLowerCase().includes(searchTerm.toLowerCase())
    );

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
                <h1 className="text-3xl font-bold text-gray-900">Inventory</h1>
                <button
                    onClick={handleAdd}
                    className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
                >
                    <Plus size={20} />
                    Add Item
                </button>
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                {/* Search Bar */}
                <div className="p-4 border-b border-gray-100">
                    <div className="relative max-w-md">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                        <input
                            type="text"
                            placeholder="Search items..."
                            className="w-full pl-10 pr-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all"
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                    </div>
                </div>

                {/* Inventory List */}
                {filteredItems.length === 0 ? (
                    <div className="p-12 text-center flex flex-col items-center">
                        <div className="bg-gray-50 p-4 rounded-full mb-4">
                            <PackageOpen size={48} className="text-gray-400" />
                        </div>
                        <h3 className="text-lg font-medium text-gray-900 mb-1">No items found</h3>
                        <p className="text-gray-500">
                            {searchTerm ? 'Try adjusting your search.' : 'Get started by adding your first item.'}
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="w-full text-left">
                            <thead className="bg-gray-50 text-gray-500 text-sm font-medium">
                                <tr>
                                    <th className="px-6 py-4">Item Name</th>
                                    <th className="px-6 py-4">Date Added</th>
                                    <th className="px-6 py-4">Value</th>
                                    <th className="px-6 py-4 text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-gray-100">
                                {filteredItems.map((item) => (
                                    <tr key={item.id} className="hover:bg-gray-50 transition-colors group">
                                        <td className="px-6 py-4 font-medium text-gray-900">
                                            <Link to={`/inventory/${item.id}`} className="hover:text-indigo-600 transition-colors flex items-center gap-2">
                                                {item.name}
                                            </Link>
                                        </td>
                                        <td className="px-6 py-4 text-gray-500">
                                            {item.createdAt ? new Date(item.createdAt).toLocaleDateString() : 'Unknown Date'}
                                        </td>
                                        <td className="px-6 py-4 font-medium text-gray-900">${item.price.toFixed(2)}</td>
                                        <td className="px-6 py-4 text-right">
                                            <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                                <button
                                                    onClick={() => handleEdit(item)}
                                                    className="p-2 text-gray-400 hover:text-blue-600 hover:bg-blue-50 rounded-lg transition-colors"
                                                    title="Edit"
                                                >
                                                    <Edit2 size={18} />
                                                </button>
                                                <button
                                                    onClick={() => handleDelete(item.id)}
                                                    className="p-2 text-gray-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors"
                                                    title="Delete"
                                                >
                                                    <Trash2 size={18} />
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <InventoryForm
                isOpen={isFormOpen}
                onClose={() => setIsFormOpen(false)}
                onSubmit={handleFormSubmit}
                initialData={editingItem}
                title={editingItem ? 'Edit Item' : 'Add New Item'}
            />
        </div>
    );
}
