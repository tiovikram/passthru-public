'use server';

import { FunctionError } from '@/errors/function-error';

import { createClient } from '@/utils/supabase/server';

export default async function getClicks(
  linkId: string,
  intervals: string[]
): Promise<number[]> {
  const supabase = createClient();

  const { data, error } = await supabase.functions.invoke('get-clicks', {
    body: {
      linkId: linkId,
      intervals: intervals
    }
  });

  if (error) {
    throw new FunctionError(
      `Error: Unable to get analytics for link ${linkId}`,
      error
    );
  } else {
    return data as number[];
  }
}
