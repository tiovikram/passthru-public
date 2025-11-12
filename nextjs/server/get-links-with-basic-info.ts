'use server';

import { FunctionError } from '@/errors/function-error';

import { LinkInformationShort } from '@/models/link';

import { createClient } from '@/utils/supabase/server';

export default async function getLinksWithBasicInfo(): Promise<
  LinkInformationShort[]
> {
  const supabase = createClient();

  // TODO: Remove this to retrieve the user
  /*
    const getUserResponse = await supabase.auth.getUser();

    if (getUserResponse.error) {
        throw new FunctionError("Error: Unable to retrieve user", getUserResponse.error.toString());
    }
    */

  const getLinksWithBasicInfoResponse = await supabase.functions.invoke(
    'get-links-with-basic-info',
    {
      body: {
        user: {
          id: '00000000-0000-0000-0000-000000000000'
        }
      }
    }
  );

  if (getLinksWithBasicInfoResponse.error) {
    throw new FunctionError(
      'Error: Unable to retrieve links for user',
      getLinksWithBasicInfoResponse.toString()
    );
  }

  return getLinksWithBasicInfoResponse.data.map(
    (link: LinkInformationShort) => {
      return {
        ...link,
        created: new Date(link.created),
        lastClicked: new Date(link.lastClicked),
        lastModified: new Date(link.lastModified)
      };
    }
  );
}
