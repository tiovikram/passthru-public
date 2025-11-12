'use server';

import { FunctionError } from '@/errors/function-error';

import { ABTest, ABTestItem } from '@/models/ab-test';
import { LinkInformationExpanded } from '@/models/link';
import { LinkActivity, UserAction } from '@/models/link-activity';

import { createClient } from '@/utils/supabase/server';

export default async function getLinkWithExpandedInfo(
  linkId: string
): Promise<LinkInformationExpanded> {
  const supabase = createClient();

  const { data, error } = await supabase.functions.invoke(
    'get-link-with-expanded-info',
    {
      body: {
        linkId: linkId
      }
    }
  );

  if (error) {
    throw new FunctionError(
      'Error: Unable to retrieve link details',
      error.toString()
    );
  }

  return {
    ...data,
    created: new Date(data.created),
    lastClicked: new Date(data.lastClicked),
    lastModified: new Date(data.lastModified),
    abTest: data.abTest?.map((abTest: ABTest) => {
      return {
        startAt: new Date(abTest.startAt),
        endAt: new Date(abTest.endAt),
        abTestItems: abTest.abTestItems.map((abTestItem: ABTestItem) => {
          return {
            startAt: new Date(abTestItem.startAt),
            endAt: new Date(abTestItem.endAt),
            assetUrl: abTestItem.assetUrl
          };
        })
      };
    }),
    linkSecurity: {
      passcode: data.linkSecurity?.passcode,
      accessStartAt: data.linkSecurity.accessStartAt,
      accessEndAt: data.linkSecurity.accessEndAt
    },
    linkActivity: data.linkActivity.map(
      (linkActivity: LinkActivity): LinkActivity => {
        return {
          userAction: linkActivity.userAction as UserAction,
          performedAt: new Date(linkActivity.performedAt)
        };
      }
    )
  };
}
