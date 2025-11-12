'use server';

import { FunctionError } from '@/errors/function-error';
import { UserNotFoundError } from '@/errors/user-not-found-error';

import { createClient } from '@/utils/supabase/server';

export default async function getSpaces(userId: string): Promise<string[]> {
  const supabase = createClient();

  const { data, error } = await supabase.functions.invoke('get-spaces', {
    body: {
      userId
    }
  });

  if (error) {
    throw new FunctionError(
      "Unable to retrieve User's Spaces",
      "An Error Occurred while trying to retrieve User's Spaces"
    );
  }

  if (data.length === 0) {
    throw new UserNotFoundError(userId);
  }

  return data;
}
