import { User } from "./user.ts";
import { ABTest } from "./ab-test.ts";
import { LinkSecurity } from "./link-security.ts";
import { Asset } from "./asset.ts";

export interface CreateLink {
    user: User;
    spaceName: string;
    landingLink: string;
    linkTitle: string;
    redirectLink: string;
    assets: Asset[];
    abTest: ABTest | null;
    linkSecurity: LinkSecurity | null;
}