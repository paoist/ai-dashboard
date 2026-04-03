export const FILTER_KEYS = ["all", "road", "rail"] as const;

export type FilterKey = (typeof FILTER_KEYS)[number];

export type KpiItem = {
  label: string;
  value: string;
  delta: string;
  positive: boolean;
};

export type RegionItem = {
  name: string;
  availability: string;
  assetStatus: string;
  missedValue: string;
  bottlenecks: number;
  risk: string;
};

export type TrendPoint = {
  month: string;
  availability: number;
  missedValue: number;
};

export type KpiBucket = {
  availability: KpiItem;
  assetStatus: KpiItem;
  missedValue: KpiItem;
  bottlenecks: KpiItem;
};

export type DashboardData = {
  updatedAt: string;
  kpis: Record<FilterKey, KpiBucket>;
  managementQuestions: string[];
  dataSources: string[];
  regions: Record<FilterKey, RegionItem[]>;
  trends: Record<FilterKey, TrendPoint[]>;
};
