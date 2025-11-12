export interface ABTestItem {
  startAt: Date;
  endAt: Date;
  assetUrl: string;
}

export interface ABTest {
  startAt: Date;
  endAt: Date;
  abTestItems: ABTestItem[];
}
