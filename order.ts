export interface Order {
    id?: string;
    user_id: string;
    items: any;
    status: 'pending' | 'In transit' | 'Delivered';
    total: number;
    created_at?: string;
}