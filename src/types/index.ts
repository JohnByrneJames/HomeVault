export interface User {
    id: string;
    name: string;
    email: string;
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
    createdAt: string;
    updatedAt: string;
}
