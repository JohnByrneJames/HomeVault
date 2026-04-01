export interface User {
    id: string;
    name: string;
    email: string;
}

export interface Category {
    id: string;
    name: string;
}

export interface Room {
    id: string;
    name: string;
}

export interface InventoryItem {
    id: string;
    name: string;
    price: number;
    notes?: string;
    serialNumber?: string;
    purchaseDate?: string;
    purchaseLocation?: string;
    warrantyExpiry?: string;
    condition?: string;
    imageUrl?: string;
    estimatedValue?: number;
    categoryId?: string;
    roomId?: string;
    category?: Category;
    room?: Room;
    createdAt: string;
    updatedAt: string;
}
