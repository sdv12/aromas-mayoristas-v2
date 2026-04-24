import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

// Cliente con service role para operaciones del servidor (upload, etc.)
export const supabaseAdmin = createClient(supabaseUrl, supabaseServiceKey);

// Nombre del bucket para imágenes de productos
export const PRODUCTS_BUCKET = 'product-images';
