import { DIYItem } from '../../Mobile/types/diy';
import {supabase} from './supabaseClient';

//get diy
export async function getDIY(): Promise<DIYItem[]> {
    const { data, error } = await supabase.from('diy').select('*');

    if (error) throw error;
    return data;
}

//add diy
export async function addDIYById(id: string): Promise<DIYItem> {
    const { data, error } = await supabase.from('diy').select('*').eq('id', id).single();

    if (error) throw error;
    return data;
}