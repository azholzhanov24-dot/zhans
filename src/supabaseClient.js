import { createClient } from '@supabase/supabase-js'

const supabaseUrl =
  import.meta.env.VITE_SUPABASE_URL || 'https://ofjvtuhpizizagyajilq.supabase.co'
const supabaseAnonKey =
  import.meta.env.VITE_SUPABASE_ANON_KEY ||
  'sb_publishable_fxGpV4g-itpG8GjqyZzRzQ_siSqWDkO'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)
