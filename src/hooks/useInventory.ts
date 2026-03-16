import { useState, useEffect } from 'react';
import type { InventoryItem } from '../types';
import { api } from '../lib/api';

/**
 * Custom hook for managing inventory items.
 * Handles CRUD operations and persists data to LocalStorage.
 * Also provides summary statistics for the dashboard.
 */
export function useInventory() {
    const [items, setItems] = useState<InventoryItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    // Fetch items from the API
    const fetchItems = async () => {
        setIsLoading(true);
        try {
            const data = await api.get('/items');
            setItems(data);
        } catch (error) {
            console.error('Failed to fetch items:', error);
            // On auth error, you might want to trigger a logout here in a full app
        } finally {
            setIsLoading(false);
        }
    };

    // Load items on mount
    useEffect(() => {
        fetchItems();
    }, []);

    const addItem = async (item: Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>) => {
        try {
            const newItem = await api.post('/items', { data: item });
            setItems((prev) => [newItem, ...prev]);
        } catch (error) {
            console.error('Failed to add item:', error);
            throw error;
        }
    };

    const updateItem = async (id: string, updatedFields: Partial<Omit<InventoryItem, 'id' | 'createdAt' | 'updatedAt'>>) => {
        try {
            const updatedItem = await api.put(`/items/${id}`, { data: updatedFields });
            setItems((prev) =>
                prev.map((item) => (item.id === id ? updatedItem : item))
            );
        } catch (error) {
            console.error('Failed to update item:', error);
            throw error;
        }
    };

    const deleteItem = async (id: string) => {
        try {
            await api.delete(`/items/${id}`);
            setItems((prev) => prev.filter((item) => item.id !== id));
        } catch (error) {
            console.error('Failed to delete item:', error);
            throw error;
        }
    };

    const stats = {
        totalItems: items.length,
        totalValue: items.reduce((sum, item) => sum + item.price, 0),
        recentItems: items.slice(0, 5), // Get 5 most recent
    };

    return {
        items,
        addItem,
        updateItem,
        deleteItem,
        isLoading,
        stats,
    };
}
