/* 
-------- NOTE: Only to be used to seed analytics in test environment --------
*/

import { PostgresJsDatabase } from "npm:drizzle-orm/postgres-js/driver";

import * as schema from "../schema.ts";
import { linkVisit } from "../schema.ts";

export class SeedAnalyticsDataService {

    private database: PostgresJsDatabase<typeof schema>

    constructor(database: PostgresJsDatabase<typeof schema>) {
        if (Deno.env.get('ENVIRONMENT') !== "test") {
            throw Error("Error: Cannot be used outside test environment");
        }

        this.database = database;
    }

    public async seedDatabase(linkId: string, visitTimestamps: string[]) {
        await this.database.insert(linkVisit).values(
            visitTimestamps.map((visitTimestamp: string) => {
                return {
                    link_id: linkId,
                    visited_at: new Date(visitTimestamp),
                }
            }
        ));
    }

}