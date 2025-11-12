export interface ABTestItemDatabaseFormat {
    id: string,
    start_at: Date,
    end_at: Date,
    asset_id: string,
}

export interface ABTestDatabaseFormat {
    id: string,
    start_at: Date,
    end_at: string,
    abTestItem: ABTestItemDatabaseFormat[],
}