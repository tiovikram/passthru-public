import { Asset } from "./asset.ts";
import { UnparsedABTest } from "./unparsed-ab-test.ts";
import { UnparsedLinkSecurity } from "./unparsed-link-security.ts";

export interface UpdateLinkRequest {
    userId: bigint;
    landingLink: string;
    linkTitle: string;
    redirectLink: string;
    ogObjects: Asset[];
    abTest: UnparsedABTest;
    linkSecurity: UnparsedLinkSecurity;
}