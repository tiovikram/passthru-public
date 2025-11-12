import { Asset } from "./asset.ts";
import { UnparsedABTest } from "./unparsed-ab-test.ts";
import { UnparsedLinkSecurity } from "./unparsed-link-security.ts";
import { User } from "./user.ts";

export interface CreateLinkRequest {
    user: User;
    spaceName: string;
    landingLink: string;
    linkTitle: string;
    redirectLink: string;
    assets: Asset[];
    abTest: UnparsedABTest;
    linkSecurity: UnparsedLinkSecurity;
}