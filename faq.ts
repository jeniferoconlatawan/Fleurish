import { FAQItem } from '../../Mobile/types/faq';
import {supabase} from './supabaseClient';

export async function getFAQ(): Promise<FAQItem[]> {
    const { data, error } = await supabase.from('faq').select('*');

    if (error) throw error;
    return data;
}