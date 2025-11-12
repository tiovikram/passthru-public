'use server';

import { FunctionError } from '@/errors/function-error';
import { UserNotLoggedInError } from '@/errors/user-not-logged-in-error';
import { createClient } from '@/utils/supabase/server';
import { User } from '@supabase/supabase-js';

export default async function getUser(): Promise<User> {
  return {
    id: '00000000-0000-0000-0000-000000000000',
    app_metadata: {},
    user_metadata: {},
    aud: '',
    created_at: ''
  };

  const supabaseClient = createClient();

  const { data, error } = await supabaseClient.auth.getUser();

  if (error) {
    throw new FunctionError(
      'Unable to retrieve User',
      'An Error Occured while trying to retrieve the User'
    );
  }

  if (data.user === null) throw new UserNotLoggedInError();

  // return data.user;
}
