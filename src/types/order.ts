import { CartItem } from './cart';

export interface Order {
    id: string;
    userId: string;
    user?: {
        id: string;
        name: string;
        email: string;
        role: string;
    };
    items: CartItem[];
    total: number;
    status: string;
    createdAt: string;
    updatedAt: string;
}
