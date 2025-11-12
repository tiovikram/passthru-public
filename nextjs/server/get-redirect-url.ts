'use server';

import { createClient } from '@/utils/supabase/server';

export default async function getRedirectUrl(
  spaceName: string,
  landingLink: string,
  userData: {}
): Promise<string> {
  const supabase = createClient();

  const { data, error } = await supabase.functions.invoke('get-redirect-url', {
    body: {
      spaceName,
      landingLink,
      now: new Date().toISOString()
    }
  });

  if (error) {
    throw Error(); // NOTE: Redirect to 404 NOT_FOUND page
  }

  return data;
}
