import { AssetDatabaseFormat } from "./asset-database-format.ts";
import { ABTestDatabaseFormat } from "./ab-test-database-format.ts";
import { LinkActivityDatabaseFormat } from "./link-activity-database-format.ts"
import { LinkSecurityDatabaseFormat } from "./link-security-database-format.ts";

export interface ExpandedLinkDatabaseFormat {
    id: string,
    space_name: string,
    landing_link: string,
    link_title: string,
    redirect_link: string,
    created_at: Date,
    modified_at: Date,
    last_visited_at: Date,
    asset: AssetDatabaseFormat[],
    abTest: ABTestDatabaseFormat[],
    linkSecurity: LinkSecurityDatabaseFormat,
    linkActivity: LinkActivityDatabaseFormat[],
}