import { useState, useEffect, useCallback } from 'react';
import { api } from '../lib/api';
import type { Category, Room } from '../types';

export function useMetadata() {
    const [categories, setCategories] = useState<Category[]>([]);
    const [rooms, setRooms] = useState<Room[]>([]);
    const [isLoading, setIsLoading] = useState(false);

    const fetchMetadata = useCallback(async () => {
        setIsLoading(true);
        try {
            const [cats, rms] = await Promise.all([
                api.get('/categories'),
                api.get('/rooms')
            ]);
            setCategories(cats);
            setRooms(rms);
        } catch (error) {
            console.error('Failed to fetch metadata', error);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchMetadata();
    }, [fetchMetadata]);

    const addCategory = async (name: string) => {
        try {
            const newCat = await api.post('/categories', { data: { name } });
            setCategories(prev => [...prev, newCat].sort((a, b) => a.name.localeCompare(b.name)));
            return newCat;
        } catch (error) {
            console.error('Failed to add category', error);
            throw error;
        }
    };

    const addRoom = async (name: string) => {
        try {
            const newRoom = await api.post('/rooms', { data: { name } });
            setRooms(prev => [...prev, newRoom].sort((a, b) => a.name.localeCompare(b.name)));
            return newRoom;
        } catch (error) {
            console.error('Failed to add room', error);
            throw error;
        }
    };

    return {
        categories,
        rooms,
        addCategory,
        addRoom,
        isLoading,
        refresh: fetchMetadata
    };
}
