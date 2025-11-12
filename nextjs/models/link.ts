import { ABTest } from '@/models/ab-test';
import { ImmutableAsset } from '@/models/asset';
import { LinkActivity } from '@/models/link-activity';
import { LinkSecurity } from '@/models/link-security';

export interface LinkInformationShort {
  created: Date;
  landingLink: string;
  lastClicked: Date;
  lastModified: Date;
  linkId: string;
  linkTitle: string;
  redirectLink: string;
}

export interface LinkInformationExpanded extends LinkInformationShort {
  assets: ImmutableAsset[];
  abTest: ABTest[];
  linkSecurity: LinkSecurity;
  linkActivity: LinkActivity[];
}
