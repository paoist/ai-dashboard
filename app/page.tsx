"use client";

import { useCallback, useEffect, useState } from "react";

import type { DashboardData, FilterKey, KpiItem, TrendPoint } from "@/lib/dashboard-types";
import { isDashboardData } from "@/lib/dashboard-validation";

function KpiCard({ item }: { item: KpiItem }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <p className="text-sm text-slate-500">{item.label}</p>
      <p className="mt-2 text-3xl font-semibold text-slate-900">{item.value}</p>
      <p className={`mt-2 text-sm ${item.positive ? "text-emerald-600" : "text-rose-600"}`}>
        {item.delta}
      </p>
    </div>
  );
}

function RiskBadge({ risk }: { risk: string }) {
  const colorClass =
    risk === "Hög"
      ? "bg-rose-100 text-rose-700"
      : risk === "Medel"
        ? "bg-amber-100 text-amber-700"
        : "bg-emerald-100 text-emerald-700";

  return <span className={`rounded-full px-3 py-1 text-xs font-medium ${colorClass}`}>{risk}</span>;
}

function FilterButton({
  label,
  active,
  onClick,
}: {
  label: string;
  active: boolean;
  onClick: () => void;
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-full px-4 py-2 text-sm font-medium transition ${
        active ? "bg-slate-900 text-white" : "bg-slate-100 text-slate-700 hover:bg-slate-200"
      }`}
    >
      {label}
    </button>
  );
}

function TrendBars({ points }: { points: TrendPoint[] }) {
  const maxAvailability = 100;
  const maxMissedValue = Math.max(...points.map((point) => point.missedValue), 1);

  return (
    <div className="space-y-8">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Tillgänglighet över tid</h3>
          <p className="text-xs text-slate-500">Senaste 6 månaderna</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {points.map((point) => (
            <div key={`availability-${point.month}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-sm font-medium text-slate-700">{point.month}</div>
              <div className="mt-4 flex h-40 items-end rounded-xl bg-white p-3">
                <div
                  className="w-full rounded-lg bg-slate-900 transition-all"
                  style={{ height: `${(point.availability / maxAvailability) * 100}%` }}
                />
              </div>
              <div className="mt-3 text-sm font-semibold text-slate-900">{point.availability.toFixed(1)}%</div>
            </div>
          ))}
        </div>
      </div>

      <div>
        <div className="mb-3 flex items-center justify-between">
          <h3 className="text-lg font-semibold text-slate-900">Missat ekonomiskt värde över tid</h3>
          <p className="text-xs text-slate-500">Mdkr per månad</p>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
          {points.map((point) => (
            <div key={`missed-${point.month}`} className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
              <div className="text-sm font-medium text-slate-700">{point.month}</div>
              <div className="mt-4 flex h-40 items-end rounded-xl bg-white p-3">
                <div
                  className="w-full rounded-lg bg-emerald-500 transition-all"
                  style={{ height: `${(point.missedValue / maxMissedValue) * 100}%` }}
                />
              </div>
              <div className="mt-3 text-sm font-semibold text-slate-900">{point.missedValue.toFixed(1)} Mdkr</div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [filter, setFilter] = useState<FilterKey>("all");

  const loadData = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/kpi", { cache: "no-store" });
      if (!res.ok) {
        throw new Error("Kunde inte hämta KPI-data.");
      }

      const json: unknown = await res.json();
      if (!isDashboardData(json)) {
        throw new Error("API-svaret har fel format.");
      }

      setData(json);
    } catch (err) {
      setData(null);
      setError(err instanceof Error ? err.message : "Okänt fel.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadData();
  }, [loadData]);

  if (loading) {
    return (
      <main className="min-h-screen bg-slate-50 p-8">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h1 className="text-3xl font-bold text-slate-900">Laddar dashboard...</h1>
          </div>
        </div>
      </main>
    );
  }

  if (error || !data) {
    return (
      <main className="min-h-screen bg-slate-50 p-8">
        <div className="mx-auto max-w-6xl">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h1 className="text-3xl font-bold text-slate-900">Fel</h1>
            <p className="mt-4 text-rose-600">{error || "Ingen data kunde laddas."}</p>
            <button
              onClick={() => void loadData()}
              className="mt-6 rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white transition hover:bg-slate-700"
            >
              Försök igen
            </button>
          </div>
        </div>
      </main>
    );
  }

  const currentKpis = data.kpis[filter];
  const currentRegions = data.regions[filter];
  const currentTrends = data.trends[filter];
  const filterLabel = filter === "all" ? "Alla trafikslag" : filter === "road" ? "Väg" : "Järnväg";

  return (
    <main className="min-h-screen bg-slate-50 p-8">
      <div className="mx-auto max-w-6xl space-y-8">
        <header className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Prototyp</p>
              <h1 className="mt-2 text-4xl font-bold text-slate-900">Dashboard för transportsystemets tillgänglighet</h1>
              <p className="mt-4 max-w-3xl text-slate-600">
                En första demo för att visa tillgänglighet, anläggningsstatus, missat ekonomiskt värde och kritiska flaskhalsar.
              </p>
              <p className="mt-4 text-sm text-slate-400">Senast uppdaterad: {new Date(data.updatedAt).toLocaleString("sv-SE")}</p>
            </div>

            <div className="flex flex-wrap gap-2">
              <FilterButton label="Alla" active={filter === "all"} onClick={() => setFilter("all")} />
              <FilterButton label="Väg" active={filter === "road"} onClick={() => setFilter("road")} />
              <FilterButton label="Järnväg" active={filter === "rail"} onClick={() => setFilter("rail")} />
            </div>
          </div>
        </header>

        <section className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <p className="text-sm text-slate-500">
            Aktivt filter: <span className="font-medium text-slate-900">{filterLabel}</span>
          </p>
        </section>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
          <KpiCard item={currentKpis.availability} />
          <KpiCard item={currentKpis.assetStatus} />
          <KpiCard item={currentKpis.missedValue} />
          <KpiCard item={currentKpis.bottlenecks} />
        </section>

        <section className="grid gap-6 xl:grid-cols-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Ledningsfrågor dashboarden ska besvara</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              {data.managementQuestions.map((question) => (
                <li key={question}>• {question}</li>
              ))}
            </ul>
          </div>

          <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-semibold text-slate-900">Exempel på datakällor</h2>
            <ul className="mt-4 space-y-3 text-slate-700">
              {data.dataSources.map((source) => (
                <li key={source}>• {source}</li>
              ))}
            </ul>
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Trend över tid</h2>
            <p className="mt-2 text-slate-600">Utveckling för valt filter över de senaste sex månaderna.</p>
          </div>
          <div className="mt-6">
            <TrendBars points={currentTrends} />
          </div>
        </section>

        <section className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">Regionöversikt</h2>
            <p className="mt-2 text-slate-600">Exempeldata för att visa hur dashboarden kan brytas ned regionalt.</p>
          </div>

          <div className="mt-6 overflow-x-auto">
            <table className="min-w-full border-separate border-spacing-y-2">
              <thead>
                <tr className="text-left text-sm text-slate-500">
                  <th className="px-4 py-2">Region</th>
                  <th className="px-4 py-2">Tillgänglighet</th>
                  <th className="px-4 py-2">Anläggningsstatus</th>
                  <th className="px-4 py-2">Missat värde</th>
                  <th className="px-4 py-2">Flaskhalsar</th>
                  <th className="px-4 py-2">Risk</th>
                </tr>
              </thead>
              <tbody>
                {currentRegions.map((region) => (
                  <tr key={region.name} className="bg-slate-50 text-slate-800">
                    <td className="rounded-l-2xl px-4 py-4 font-medium">{region.name}</td>
                    <td className="px-4 py-4">{region.availability}</td>
                    <td className="px-4 py-4">{region.assetStatus}</td>
                    <td className="px-4 py-4">{region.missedValue}</td>
                    <td className="px-4 py-4">{region.bottlenecks}</td>
                    <td className="rounded-r-2xl px-4 py-4">
                      <RiskBadge risk={region.risk} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
