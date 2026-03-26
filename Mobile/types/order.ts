
// types/order.ts
import { Flower } from './flower';

export interface OrderItem {
  flower: Flower;
  quantity: number;
}

export interface Order {
  id: string;
  items: OrderItem[];
  date: string; // ISO or display format
  status: 'Pending' | 'In Transit' | 'Delivered';
  total: number;
}