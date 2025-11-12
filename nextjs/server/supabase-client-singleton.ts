import { createClient } from '@/utils/supabase/client';
import { SupabaseClient } from '@supabase/supabase-js';

import { cookies } from 'next/headers';

export default class SupabaseClientSingleton {
  private static SUPABASE_CLIENT: SupabaseClient | null = null;

  public static getSupabaseClient() {
    if (!this.SUPABASE_CLIENT) {
      this.SUPABASE_CLIENT = createClient();
    }

    return this.SUPABASE_CLIENT;
  }
}
