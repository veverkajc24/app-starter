import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const key = import.meta.env.VITE_SUPABASE_ANON_KEY

// Configure credentials before using Supabase. The starter can render without them.
export const supabase = url && key ? createClient(url, key) : null
