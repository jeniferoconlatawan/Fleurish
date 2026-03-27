import {supabase} from './supabaseClient';
import {Flower} from '../../Mobile/types/flower';

export async function getFlowers(): Promise<Flower[]> {
    const { data, error } = await supabase.from('flowers').select('*');

    if (error) { throw error; }
    return data;
}

export async function getFlowersById(flowerId: string): Promise<Flower> {
    const { data, error } = await supabase.from('flowers').select('*').eq('id', flowerId).single();

    if (error) { throw error; }
    return data;
}

export async function addFlower(flower: Flower) {
    const { data, error } = await supabase.from('flowers').insert(flower);

    if (error) throw error;
    return data;
}