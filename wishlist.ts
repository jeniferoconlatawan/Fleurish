import {supabase} from './supabaseClient';

//Get wishlist items for a user
export async function getWishlist(userId: string) {
    const { data, error } = await supabase.from('wishlist').select('*').eq('user_id', userId);

    if (error) throw error;
    return data;
}

//Add item to wishlist
export async function addToWishlist(userId: string, itemId: string, flowerId: string) {
    const { data, error } = await supabase.from('wishlist').insert(
        { user_id: userId, item_id: itemId, flower_id: flowerId });

    if (error) throw error;
    return data;
}

//Remove item from wishlist
export async function removeFromWishlist(userId: string, itemId: string) {
    const { data, error } = await supabase.from('wishlist').delete().eq('id', userId);

    if (error) throw error;
    return data;
}