import React, { useState, useEffect } from 'react';
import { X, Camera, Upload, DollarSign, Calendar, Info, Tag, Hash, FileText, CheckCircle2, Library, Home, Plus } from 'lucide-react';
import type { InventoryItem } from '../types';
import { api } from '../lib/api';
import { useMetadata } from '../hooks/useMetadata';

interface InventoryFormProps {
    isOpen: boolean;
    onClose: () => void;
    onSubmit: (item: Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt' | 'category' | 'room'>) => void;
    initialData?: InventoryItem | null;
    title: string;
}

export default function InventoryForm({ isOpen, onClose, onSubmit, initialData, title }: InventoryFormProps) {
    const [name, setName] = useState('');
    const [price, setPrice] = useState('');
    const [notes, setNotes] = useState('');
    const [serialNumber, setSerialNumber] = useState('');
    const [purchaseDate, setPurchaseDate] = useState('');
    const [purchaseLocation, setPurchaseLocation] = useState('');
    const [warrantyExpiry, setWarrantyExpiry] = useState('');
    const [condition, setCondition] = useState('New');
    const [estimatedValue, setEstimatedValue] = useState('');
    const [categoryId, setCategoryId] = useState('');
    const [roomId, setRoomId] = useState('');
    
    // Metadata
    const { categories, rooms, addCategory, addRoom } = useMetadata();
    
    // Inline Add State
    const [isAddingCategory, setIsAddingCategory] = useState(false);
    const [newCategoryName, setNewCategoryName] = useState('');
    const [isAddingRoom, setIsAddingRoom] = useState(false);
    const [newRoomName, setNewRoomName] = useState('');

    // Image handling
    const [imageFile, setImageFile] = useState<File | null>(null);
    const [imagePreview, setImagePreview] = useState<string | null>(null);
    const [isUploading, setIsUploading] = useState(false);

    useEffect(() => {
        if (initialData) {
            setName(initialData.name || '');
            setPrice(initialData.price?.toString() || '');
            setNotes(initialData.notes || '');
            setSerialNumber(initialData.serialNumber || '');
            setPurchaseDate(initialData.purchaseDate ? new Date(initialData.purchaseDate).toISOString().split('T')[0] : '');
            setPurchaseLocation(initialData.purchaseLocation || '');
            setWarrantyExpiry(initialData.warrantyExpiry ? new Date(initialData.warrantyExpiry).toISOString().split('T')[0] : '');
            setCondition(initialData.condition || 'New');
            setEstimatedValue(initialData.estimatedValue?.toString() || '');
            setCategoryId(initialData.categoryId || '');
            setRoomId(initialData.roomId || '');
            setImagePreview(initialData.imageUrl ? `http://localhost:3000${initialData.imageUrl}` : null);
            setImageFile(null);
        } else {
            setName('');
            setPrice('');
            setNotes('');
            setSerialNumber('');
            setPurchaseDate('');
            setPurchaseLocation('');
            setWarrantyExpiry('');
            setCondition('New');
            setEstimatedValue('');
            setCategoryId('');
            setRoomId('');
            setImageFile(null);
            setImagePreview(null);
        }
    }, [initialData, isOpen]);

    if (!isOpen) return null;

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && e.target.files[0]) {
            const file = e.target.files[0];
            setImageFile(file);
            setImagePreview(URL.createObjectURL(file));
        }
    };

    const handleQuickAddCategory = async () => {
        if (!newCategoryName.trim()) return;
        try {
            const newCat = await addCategory(newCategoryName);
            setCategoryId(newCat.id);
            setNewCategoryName('');
            setIsAddingCategory(false);
        } catch (_e) {
            alert('Failed to add category');
        }
    };

    const handleQuickAddRoom = async () => {
        if (!newRoomName.trim()) return;
        try {
            const newRoom = await addRoom(newRoomName);
            setRoomId(newRoom.id);
            setNewRoomName('');
            setIsAddingRoom(false);
        } catch (_e) {
            alert('Failed to add room');
        }
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        
        try {
            setIsUploading(true);
            let uploadedImageUrl = initialData?.imageUrl || undefined;

            if (imageFile) {
                const formData = new FormData();
                formData.append('file', imageFile);
                
                const uploadRes = await api.post('/upload', { data: formData });
                if (uploadRes.url) {
                    uploadedImageUrl = uploadRes.url;
                }
            }

            onSubmit({
                name,
                price: parseFloat(price) || 0,
                notes: notes || undefined,
                serialNumber: serialNumber || undefined,
                purchaseDate: purchaseDate ? new Date(purchaseDate).toISOString() : undefined,
                purchaseLocation: purchaseLocation || undefined,
                warrantyExpiry: warrantyExpiry ? new Date(warrantyExpiry).toISOString() : undefined,
                condition: condition || undefined,
                estimatedValue: estimatedValue ? parseFloat(estimatedValue) : undefined,
                categoryId: categoryId || undefined,
                roomId: roomId || undefined,
                imageUrl: uploadedImageUrl
            });
            onClose();
        } catch (error) {
            console.error('Failed to save item:', error);
            alert('Failed to save the item. Please try again.');
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-gray-900/60 backdrop-blur-sm animate-in fade-in duration-200">
            <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col overflow-hidden animate-in slide-in-from-bottom-4 duration-300 border border-gray-100">
                
                <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gray-50/50">
                    <div>
                        <h2 className="text-2xl font-black text-gray-900 tracking-tight">{title}</h2>
                        <p className="text-sm text-gray-500 font-medium tracking-wide mt-1">Organize and detail your inventory item.</p>
                    </div>
                    <button onClick={onClose} className="w-10 h-10 bg-white border border-gray-200 rounded-full flex items-center justify-center text-gray-400 hover:text-gray-900 hover:border-gray-300 transition-all shadow-sm">
                        <X size={20} />
                    </button>
                </div>

                <div className="flex-1 overflow-y-auto p-6 scroll-smooth">
                    <form id="inventory-form" onSubmit={handleSubmit} className="space-y-8">
                        
                        {/* Image Upload Section */}
                        <div className="mb-6">
                            <label className="block text-sm font-bold text-gray-700 mb-3 flex items-center gap-2">
                                <Camera size={18} className="text-indigo-500" />
                                Item Photo
                            </label>
                            <div className="flex items-start gap-6">
                                <div className="w-32 h-32 flex-shrink-0 bg-gray-50 rounded-2xl border-2 border-dashed border-indigo-200 flex items-center justify-center overflow-hidden relative group transition-colors hover:bg-indigo-50 hover:border-indigo-400">
                                    {imagePreview ? (
                                        <>
                                            <img src={imagePreview} alt="Preview" className="w-full h-full object-cover" />
                                            <div className="absolute inset-0 bg-indigo-900/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                                <Upload className="text-white" size={24} />
                                            </div>
                                        </>
                                    ) : (
                                        <div className="text-center p-4">
                                            <Camera className="mx-auto text-indigo-300 mb-2" size={28} />
                                            <span className="text-xs font-semibold text-indigo-500">Upload</span>
                                        </div>
                                    )}
                                    <input 
                                        type="file" 
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                                    />
                                </div>
                                <div className="flex-1 text-sm text-gray-500 space-y-2 mt-2">
                                    <p className="font-medium text-gray-700">Add a clear photo for valuation.</p>
                                    <p>Select a JPG, PNG, or WEBP file under 5MB. This photo will be securely stored with your vault records.</p>
                                </div>
                            </div>
                        </div>

                        {/* Core Details */}
                        <div className="bg-gray-50 rounded-2xl p-5 border border-gray-100 space-y-5">
                            <h3 className="text-xs font-black uppercase text-gray-400 tracking-widest flex items-center gap-2 mb-2">
                                <Info size={14} /> Core Details
                            </h3>
                            
                            <div>
                                <label className="block text-sm font-bold text-gray-700 mb-1.5">Item Name *</label>
                                <input
                                    type="text"
                                    required
                                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm font-medium"
                                    placeholder="e.g., MacBook Pro 16-inch"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                />
                            </div>

                            <div className="grid grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1.5">Purchase Price *</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <DollarSign size={18} className="text-gray-400" />
                                        </div>
                                        <input
                                            type="number"
                                            required min="0" step="0.01"
                                            className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm font-medium"
                                            placeholder="0.00"
                                            value={price}
                                            onChange={(e) => setPrice(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-gray-700 mb-1.5">Estimated Value</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <DollarSign size={18} className="text-gray-400" />
                                        </div>
                                        <input
                                            type="number"
                                            min="0" step="0.01"
                                            className="w-full pl-9 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all shadow-sm font-medium"
                                            placeholder="Current Value"
                                            value={estimatedValue}
                                            onChange={(e) => setEstimatedValue(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Organization (Categories/Rooms) */}
                        <div className="bg-emerald-50/50 rounded-2xl p-5 border border-emerald-100/50 space-y-5">
                            <h3 className="text-xs font-black uppercase text-emerald-500 tracking-widest flex items-center gap-2 mb-2">
                                <Library size={14} /> Organization
                            </h3>
                            
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-emerald-900 mb-1.5 flex items-center justify-between">
                                        Category
                                        {!isAddingCategory && <button type="button" onClick={() => setIsAddingCategory(true)} className="text-xs text-emerald-600 hover:text-emerald-700 flex items-center"><Plus size={12}/> New</button>}
                                    </label>
                                    {isAddingCategory ? (
                                        <div className="flex items-center gap-2">
                                            <input type="text" className="w-full px-3 py-2 rounded-lg border border-emerald-300 focus:ring-emerald-500 text-sm" placeholder="New Category" value={newCategoryName} onChange={e => setNewCategoryName(e.target.value)} />
                                            <button type="button" onClick={handleQuickAddCategory} className="bg-emerald-600 text-white px-3 py-2 rounded-lg text-sm font-bold">Save</button>
                                            <button type="button" onClick={() => setIsAddingCategory(false)} className="text-gray-400 hover:text-gray-600"><X size={18}/></button>
                                        </div>
                                    ) : (
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Tag size={18} className="text-emerald-400" /></div>
                                            <select className="w-full pl-10 pr-4 py-3 rounded-xl border border-emerald-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all shadow-sm font-medium bg-white" value={categoryId} onChange={(e) => setCategoryId(e.target.value)}>
                                                <option value="">Uncategorized</option>
                                                {categories.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                                            </select>
                                        </div>
                                    )}
                                </div>
                                
                                <div>
                                    <label className="block text-sm font-bold text-emerald-900 mb-1.5 flex items-center justify-between">
                                        Room
                                        {!isAddingRoom && <button type="button" onClick={() => setIsAddingRoom(true)} className="text-xs text-emerald-600 hover:text-emerald-700 flex items-center"><Plus size={12}/> New</button>}
                                    </label>
                                    {isAddingRoom ? (
                                        <div className="flex items-center gap-2">
                                            <input type="text" className="w-full px-3 py-2 rounded-lg border border-emerald-300 focus:ring-emerald-500 text-sm" placeholder="New Room" value={newRoomName} onChange={e => setNewRoomName(e.target.value)} />
                                            <button type="button" onClick={handleQuickAddRoom} className="bg-emerald-600 text-white px-3 py-2 rounded-lg text-sm font-bold">Save</button>
                                            <button type="button" onClick={() => setIsAddingRoom(false)} className="text-gray-400 hover:text-gray-600"><X size={18}/></button>
                                        </div>
                                    ) : (
                                        <div className="relative">
                                            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none"><Home size={18} className="text-emerald-400" /></div>
                                            <select className="w-full pl-10 pr-4 py-3 rounded-xl border border-emerald-200 focus:ring-2 focus:ring-emerald-500 outline-none transition-all shadow-sm font-medium bg-white" value={roomId} onChange={(e) => setRoomId(e.target.value)}>
                                                <option value="">No Room Assigned</option>
                                                {rooms.map(r => <option key={r.id} value={r.id}>{r.name}</option>)}
                                            </select>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Identification & Tax info */}
                        <div className="bg-indigo-50/50 rounded-2xl p-5 border border-indigo-100/50 space-y-5">
                            <h3 className="text-xs font-black uppercase text-indigo-400 tracking-widest flex items-center gap-2 mb-2">
                                <Hash size={14} /> Tracking & Insurance
                            </h3>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-indigo-900 mb-1.5">Serial Number</label>
                                    <input
                                        type="text"
                                        className="w-full px-4 py-3 rounded-xl border border-indigo-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm font-mono text-sm"
                                        placeholder="S/N or IMEI"
                                        value={serialNumber}
                                        onChange={(e) => setSerialNumber(e.target.value)}
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-indigo-900 mb-1.5">Condition</label>
                                    <select
                                        className="w-full px-4 py-3 rounded-xl border border-indigo-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm font-medium text-gray-700 bg-white"
                                        value={condition}
                                        onChange={(e) => setCondition(e.target.value)}
                                    >
                                        <option value="New">New</option>
                                        <option value="Excellent">Excellent</option>
                                        <option value="Good">Good</option>
                                        <option value="Fair">Fair</option>
                                        <option value="Poor">Poor</option>
                                    </select>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                <div>
                                    <label className="block text-sm font-bold text-indigo-900 mb-1.5">Purchase Date</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Calendar size={18} className="text-indigo-400" />
                                        </div>
                                        <input
                                            type="date"
                                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-indigo-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm font-medium text-gray-700"
                                            value={purchaseDate}
                                            onChange={(e) => setPurchaseDate(e.target.value)}
                                        />
                                    </div>
                                </div>
                                <div>
                                    <label className="block text-sm font-bold text-indigo-900 mb-1.5">Purchase Location</label>
                                    <div className="relative">
                                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                                            <Tag size={18} className="text-indigo-400" />
                                        </div>
                                        <input
                                            type="text"
                                            className="w-full pl-10 pr-4 py-3 rounded-xl border border-indigo-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm font-medium"
                                            placeholder="Store or Website"
                                            value={purchaseLocation}
                                            onChange={(e) => setPurchaseLocation(e.target.value)}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Notes */}
                        <div>
                            <label className="block text-sm font-bold text-gray-700 mb-1.5 flex items-center gap-2">
                                <FileText size={16} className="text-gray-400" />
                                Notes
                            </label>
                            <textarea
                                rows={3}
                                className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all shadow-sm font-medium resize-none"
                                placeholder="Any additional details, modifications, or histories..."
                                value={notes}
                                onChange={(e) => setNotes(e.target.value)}
                            />
                        </div>

                    </form>
                </div>

                {/* Footer fixed */}
                <div className="p-6 border-t border-gray-100 bg-gray-50 flex gap-3">
                    <button
                        type="button"
                        onClick={onClose}
                        className="flex-1 px-6 py-3.5 rounded-xl border border-gray-200 text-gray-700 font-bold hover:bg-white hover:border-gray-300 transition-all shadow-sm"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        form="inventory-form"
                        disabled={isUploading}
                        className="flex-[2] flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 text-white font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg shadow-indigo-200 disabled:opacity-70"
                    >
                        {isUploading ? (
                            <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                        ) : (
                            <CheckCircle2 size={20} />
                        )}
                        {isUploading ? 'Saving...' : 'Save Item'}
                    </button>
                </div>
            </div>
        </div>
    );
}
