export interface User {
    id: string;
    name: string;
    email: string;
}

export interface InventoryItem {
    id: string;
    name: string;
    price: number;
    dateAdded: string; // ISO date string
}
