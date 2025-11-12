import { ABTest } from "./models/ab-test.ts";
import { ABTestItem } from "./models/ab-test-item.ts";
import { CreateLink } from "./models/create-link.ts";
import { CreateLinkRequest } from "./models/create-link-request.ts";
import { LinkSecurity } from "./models/link-security.ts";
import { UnparsedABTest } from "./models/unparsed-ab-test.ts";
import { UnparsedABTestItem } from "./models/unparsed-ab-test-item.ts";
import { UnparsedLinkSecurity } from "./models/unparsed-link-security.ts";
import { UpdateLink } from "./models/update-link.ts";
import { UpdateLinkRequest } from "./models/update-link-request.ts";

import { DatetimeUtils } from "./utils/datetime-utils.ts";

export class LinkRequestParser {

    private datetimeUtils: DatetimeUtils;

    constructor(datetimeUtils: DatetimeUtils) {
        this.datetimeUtils = datetimeUtils;
    }

    public parseCreateLinkRequest(createLinkRequest: CreateLinkRequest): CreateLink {
        return {
            ...createLinkRequest,
            abTest: createLinkRequest.abTest ? this.parseUnparsedABTest(createLinkRequest.abTest) : null,
            linkSecurity: createLinkRequest.linkSecurity ? this.parseUnparsedLinkSecurity(createLinkRequest.linkSecurity) : null,
        }
    }

    public parseUpdateLinkRequest(updateLinkRequest: UpdateLinkRequest): UpdateLink {
        return {
            ...updateLinkRequest,
            abTest: this.parseUnparsedABTest(updateLinkRequest.abTest),
            linkSecurity: this.parseUnparsedLinkSecurity(updateLinkRequest.linkSecurity),
        }
    } 

    private parseUnparsedABTestItem(unparsedABTestItem: UnparsedABTestItem): ABTestItem {
        const parsedStartAt: Date = this.datetimeUtils.parseDatetime(
            unparsedABTestItem.startAt,
            `Error: Invalid AB Test Start Time for AB Test Item {unparsedABTestItem.ogObjectIdx}`,
            "startAt",
            "functions/_shared/link-request-parser.ts",
            44,
        );

        const parsedEndAt: Date = this.datetimeUtils.parseDatetime(
            unparsedABTestItem.endAt,
            `Error: Invalid AB Test End Time for AB Test Item {unparsedABTestItem.ogObjectIdx}`,
            "endAt",
            "function/_shared/link-request-parser.ts",
            52,
        );

        return {
            assetUrl: unparsedABTestItem.assetUrl,
            startAt: parsedStartAt,
            endAt: parsedEndAt,
        }
    }

    private parseUnparsedABTest(unparsedABTest: UnparsedABTest): ABTest {
        const parsedStartAt: Date = this.datetimeUtils.parseDatetime(
            unparsedABTest.startAt,
            "Error: Invalid AB Test Start Time",
            "startAt",
            "functions/_shared/link-request-parser.ts",
            68,
        );

        const parsedEndAt: Date = this.datetimeUtils.parseDatetime(
            unparsedABTest.endAt,
            "Error: Invalid AB Test End Time",
            "endAt",
            "functions/_shared/link-request-parser.ts",
            76,
        );

        const parsedAbTestItems: ABTestItem[] = unparsedABTest.abTestItems.map(
            (abTestItem: UnparsedABTestItem) => 
                this.parseUnparsedABTestItem(abTestItem)
        );

        return {
            startAt: parsedStartAt,
            endAt: parsedEndAt,
            abTestItems: parsedAbTestItems,
        }
    }

    private parseUnparsedLinkSecurity(unparsedLinkSecurity: UnparsedLinkSecurity): LinkSecurity {
        let parsedAccessStartAt: Date | null = null;
        if (unparsedLinkSecurity.accessStartAt) {
            parsedAccessStartAt = this.datetimeUtils.parseDatetime(
                unparsedLinkSecurity.accessStartAt,
                "Error: Invalid Link Access Start Datetime",
                "accessStartAt",
                "functions/_shared/link-request-parser.ts",
                99
            );
        }
        
        let parsedAccessEndAt: Date | null = null;
        if (unparsedLinkSecurity.accessEndAt) {
            parsedAccessEndAt = this.datetimeUtils.parseDatetime(
                unparsedLinkSecurity.accessEndAt,
                "Error: Invalid Link Access End At Datetime",
                "accessEndAt",
                "functions/_shared/link-request-parser.ts",
                110
            );
        }

        return {
            linkPasscode: unparsedLinkSecurity.linkPasscode,
            accessStartAt: parsedAccessStartAt,
            accessEndAt: parsedAccessEndAt,
        }
    } 

}