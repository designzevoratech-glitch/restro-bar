import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || 'https://yhmdixixbndshjsjsjsm.supabase.co';
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || 'dummy_key';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type MenuItem = {
    id: string;
    name: string;
    description: string;
    price: string;
    category: string;
    image_url: string;
    is_available: boolean;
};

export type Event = {
    id: string;
    title: string;
    date: string;
    time: string;
    description: string;
    image_url: string;
};

export type Reservation = {
    id: string;
    name: string;
    email: string;
    phone: string;
    guests: number;
    date: string;
    time: string;
    special_requests?: string;
    status: 'pending' | 'confirmed' | 'cancelled';
};
