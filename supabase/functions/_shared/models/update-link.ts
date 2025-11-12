import { Asset } from "./asset.ts";
import { ABTest } from "./ab-test.ts";
import { LinkSecurity } from "./link-security.ts";

export interface UpdateLink {
    userId: bigint;
    landingLink: string;
    linkTitle: string;
    redirectLink: string;
    ogObjects: Asset[];
    abTest: ABTest;
    linkSecurity: LinkSecurity;
}