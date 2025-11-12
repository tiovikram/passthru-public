import { ABTestItem } from "./ab-test-item.ts";

export interface ABTest {
    startAt: Date;
    endAt: Date;
    abTestItems: ABTestItem[];
}