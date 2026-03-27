import { supabase } from "./supabaseClient";
import { Order } from '../types/order';

//create new folder
export async function createOrder(order: Order) {
  const { data, error } = await supabase.from('orders').insert(order);

  if (error) throw error;
  return data;
}

//get user orders
export async function getOrders(userId: string) {
    const { data, error } = await supabase.from('orders').select('*').eq('user_id', userId);

    if (error) throw error;
    return data;
}