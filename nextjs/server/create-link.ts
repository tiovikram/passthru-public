'use server';

import { createClient } from '@/utils/supabase/server';

export default async function createLink(createLinkRequest: any) {
  const supabase = createClient();

  const { data, error } = await supabase.functions.invoke('create-link', {
    body: createLinkRequest
  });
  if (error) {
    throw Error('Unable to Create New Link');
  }
  return data;
}
