import { useState, useEffect } from 'react';
import type { InventoryItem } from '../types';

/**
 * Custom hook for managing inventory items.
 * Handles CRUD operations and persists data to LocalStorage.
 * Also provides summary statistics for the dashboard.
 */
export function useInventory() {
    const [items, setItems] = useState<InventoryItem[]>([]);
    const [isLoading, setIsLoading] = useState(true);

    // Load items from local storage
    useEffect(() => {
        const storedItems = localStorage.getItem('homevault_inventory');
        if (storedItems) {
            setItems(JSON.parse(storedItems));
        }
        setIsLoading(false);
    }, []);

    // Save items to local storage whenever they change
    useEffect(() => {
        if (!isLoading) {
            localStorage.setItem('homevault_inventory', JSON.stringify(items));
        }
    }, [items, isLoading]);

    const addItem = (item: Omit<InventoryItem, 'id' | 'dateAdded'>) => {
        const newItem: InventoryItem = {
            ...item,
            id: crypto.randomUUID(),
            dateAdded: new Date().toISOString(),
        };
        setItems((prev) => [newItem, ...prev]);
    };

    const updateItem = (id: string, updatedFields: Partial<Omit<InventoryItem, 'id' | 'dateAdded'>>) => {
        setItems((prev) =>
            prev.map((item) => (item.id === id ? { ...item, ...updatedFields } : item))
        );
    };

    const deleteItem = (id: string) => {
        setItems((prev) => prev.filter((item) => item.id !== id));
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
