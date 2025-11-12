import { count } from "npm:drizzle-orm";
import { PostgresJsDatabase } from "npm:drizzle-orm/postgres-js/driver";
import { eq, and, gt, lte } from "npm:drizzle-orm/expressions";

import * as schema from "../schema.ts";
import { linkVisit } from "../schema.ts";

export class AnalyticsDataService {

    private database : PostgresJsDatabase<typeof schema>;
    
    constructor(database: PostgresJsDatabase<typeof schema>) {
        this.database = database;
    }

    public async getAnalytics(linkId: string, intervals: Date[]): Promise<number[]> {
        const results = [];

        results.push(
            this.database.select(
                { count: count(linkVisit.id) }
            ).from(linkVisit).where(
                and(
                    eq(linkVisit.link_id, linkId),
                    lte(linkVisit.visited_at, intervals[0]),
                ),
            )
        );

        for (let i = 0; i < intervals.length - 1; i++) {
            const start = intervals[i];
            const end = intervals[i + 1];
            results.push(
                this.database.select(
                    { count: count(linkVisit.id) }
                ).from(linkVisit).where(
                    and(
                        and(
                            gt(linkVisit.visited_at, start),
                            lte(linkVisit.visited_at, end)
                        ), eq(linkVisit.link_id, linkId),
                    )
                )
            );
        }

        const analyticsResults : number[] = [];

        for (let i = 0; i < results.length; i++) {
            analyticsResults[i] = (await results[i])[0].count;
        }

        return analyticsResults;
    }

}