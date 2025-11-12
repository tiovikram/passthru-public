import { UnparsedABTestItem } from "./unparsed-ab-test-item.ts";

export interface UnparsedABTest {
    startAt: string;
    endAt: string;
    abTestItems: UnparsedABTestItem[];
}