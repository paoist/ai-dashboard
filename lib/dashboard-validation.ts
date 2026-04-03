import { FILTER_KEYS, type DashboardData, type FilterKey } from "@/lib/dashboard-types";

function isObject(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null;
}

function isKpiItem(value: unknown): boolean {
  if (!isObject(value)) {
    return false;
  }

  return (
    typeof value.label === "string" &&
    typeof value.value === "string" &&
    typeof value.delta === "string" &&
    typeof value.positive === "boolean"
  );
}

function hasValidKpiBucket(container: Record<string, unknown>, key: FilterKey): boolean {
  const bucket = container[key];
  if (!isObject(bucket)) {
    return false;
  }

  return ["availability", "assetStatus", "missedValue", "bottlenecks"].every((metric) =>
    isKpiItem(bucket[metric]),
  );
}

function isRegionItem(value: unknown): boolean {
  if (!isObject(value)) {
    return false;
  }

  return (
    typeof value.name === "string" &&
    typeof value.availability === "string" &&
    typeof value.assetStatus === "string" &&
    typeof value.missedValue === "string" &&
    typeof value.bottlenecks === "number" &&
    typeof value.risk === "string"
  );
}

function isTrendPoint(value: unknown): boolean {
  if (!isObject(value)) {
    return false;
  }

  return (
    typeof value.month === "string" &&
    typeof value.availability === "number" &&
    typeof value.missedValue === "number"
  );
}

function hasValidFilteredArray(
  container: Record<string, unknown>,
  validator: (value: unknown) => boolean,
): boolean {
  return FILTER_KEYS.every((key) => {
    const value = container[key];
    return Array.isArray(value) && value.every(validator);
  });
}

export function isDashboardData(value: unknown): value is DashboardData {
  if (!isObject(value)) {
    return false;
  }

  if (typeof value.updatedAt !== "string") {
    return false;
  }

  if (!isObject(value.kpis) || !FILTER_KEYS.every((key) => hasValidKpiBucket(value.kpis, key))) {
    return false;
  }

  if (!Array.isArray(value.managementQuestions) || !value.managementQuestions.every((item) => typeof item === "string")) {
    return false;
  }

  if (!Array.isArray(value.dataSources) || !value.dataSources.every((item) => typeof item === "string")) {
    return false;
  }

  if (!isObject(value.regions) || !hasValidFilteredArray(value.regions, isRegionItem)) {
    return false;
  }

  if (!isObject(value.trends) || !hasValidFilteredArray(value.trends, isTrendPoint)) {
    return false;
  }

  return true;
}
