import type { DashboardData } from "@/lib/dashboard-types";

const baseDashboardData: Omit<DashboardData, "updatedAt"> = {
  kpis: {
    all: {
      availability: {
        label: "Transportsystemets tillgänglighet",
        value: "91,8%",
        delta: "+1,2 procentenheter",
        positive: true,
      },
      assetStatus: {
        label: "Anläggningsstatus",
        value: "79/100",
        delta: "-2 senaste perioden",
        positive: false,
      },
      missedValue: {
        label: "Missat ekonomiskt värde",
        value: "11,3 Mdkr",
        delta: "-0,8 Mdkr",
        positive: true,
      },
      bottlenecks: {
        label: "Kritiska flaskhalsar",
        value: "17",
        delta: "+3 objekt",
        positive: false,
      },
    },
    road: {
      availability: {
        label: "Tillgänglighet väg",
        value: "94,2%",
        delta: "+0,7 procentenheter",
        positive: true,
      },
      assetStatus: {
        label: "Status väg",
        value: "82/100",
        delta: "-1 senaste perioden",
        positive: false,
      },
      missedValue: {
        label: "Missat ekonomiskt värde väg",
        value: "4,1 Mdkr",
        delta: "-0,3 Mdkr",
        positive: true,
      },
      bottlenecks: {
        label: "Kritiska flaskhalsar väg",
        value: "7",
        delta: "+1 objekt",
        positive: false,
      },
    },
    rail: {
      availability: {
        label: "Tillgänglighet järnväg",
        value: "88,1%",
        delta: "+1,8 procentenheter",
        positive: true,
      },
      assetStatus: {
        label: "Status järnväg",
        value: "75/100",
        delta: "-3 senaste perioden",
        positive: false,
      },
      missedValue: {
        label: "Missat ekonomiskt värde järnväg",
        value: "7,2 Mdkr",
        delta: "-0,5 Mdkr",
        positive: true,
      },
      bottlenecks: {
        label: "Kritiska flaskhalsar järnväg",
        value: "10",
        delta: "+2 objekt",
        positive: false,
      },
    },
  },
  managementQuestions: [
    "Hur tillgängligt är transportsystemet just nu?",
    "Var är statusen i anläggningen svagast?",
    "Var uppstår störst missat samhällsekonomiskt värde?",
    "Vilka regioner eller stråk bör prioriteras först?",
  ],
  dataSources: [
    "Trafikdata: punktlighet, störningar, trafikflöden",
    "Anläggningsdata: tillstånd, felhistorik, objektstatus",
    "Ekonomidata: kalkylvärden, tidsförluster, produktionsbortfall",
    "Metadata: region, stråk, väg/järnväg, kritikalitet",
  ],
  regions: {
    all: [
      {
        name: "Stockholm",
        availability: "89,0%",
        assetStatus: "76/100",
        missedValue: "12,4 Mdkr",
        bottlenecks: 5,
        risk: "Hög",
      },
      {
        name: "Väst",
        availability: "91,0%",
        assetStatus: "80/100",
        missedValue: "8,2 Mdkr",
        bottlenecks: 4,
        risk: "Medel",
      },
      {
        name: "Syd",
        availability: "93,0%",
        assetStatus: "84/100",
        missedValue: "5,6 Mdkr",
        bottlenecks: 3,
        risk: "Låg",
      },
      {
        name: "Nord",
        availability: "90,0%",
        assetStatus: "79/100",
        missedValue: "6,9 Mdkr",
        bottlenecks: 5,
        risk: "Medel",
      },
    ],
    road: [
      {
        name: "Stockholm",
        availability: "92,0%",
        assetStatus: "80/100",
        missedValue: "4,8 Mdkr",
        bottlenecks: 2,
        risk: "Medel",
      },
      {
        name: "Väst",
        availability: "95,0%",
        assetStatus: "84/100",
        missedValue: "3,1 Mdkr",
        bottlenecks: 2,
        risk: "Låg",
      },
      {
        name: "Syd",
        availability: "96,0%",
        assetStatus: "86/100",
        missedValue: "2,0 Mdkr",
        bottlenecks: 1,
        risk: "Låg",
      },
      {
        name: "Nord",
        availability: "93,0%",
        assetStatus: "81/100",
        missedValue: "2,7 Mdkr",
        bottlenecks: 2,
        risk: "Medel",
      },
    ],
    rail: [
      {
        name: "Stockholm",
        availability: "85,0%",
        assetStatus: "73/100",
        missedValue: "7,6 Mdkr",
        bottlenecks: 3,
        risk: "Hög",
      },
      {
        name: "Väst",
        availability: "88,0%",
        assetStatus: "77/100",
        missedValue: "5,1 Mdkr",
        bottlenecks: 2,
        risk: "Medel",
      },
      {
        name: "Syd",
        availability: "90,0%",
        assetStatus: "82/100",
        missedValue: "3,6 Mdkr",
        bottlenecks: 2,
        risk: "Medel",
      },
      {
        name: "Nord",
        availability: "86,0%",
        assetStatus: "75/100",
        missedValue: "4,2 Mdkr",
        bottlenecks: 3,
        risk: "Hög",
      },
    ],
  },
  trends: {
    all: [
      { month: "Nov", availability: 89.4, missedValue: 12.6 },
      { month: "Dec", availability: 89.9, missedValue: 12.2 },
      { month: "Jan", availability: 90.5, missedValue: 11.9 },
      { month: "Feb", availability: 91.0, missedValue: 11.7 },
      { month: "Mar", availability: 91.4, missedValue: 11.5 },
      { month: "Apr", availability: 91.8, missedValue: 11.3 },
    ],
    road: [
      { month: "Nov", availability: 92.6, missedValue: 4.5 },
      { month: "Dec", availability: 92.9, missedValue: 4.4 },
      { month: "Jan", availability: 93.3, missedValue: 4.3 },
      { month: "Feb", availability: 93.7, missedValue: 4.2 },
      { month: "Mar", availability: 94.0, missedValue: 4.2 },
      { month: "Apr", availability: 94.2, missedValue: 4.1 },
    ],
    rail: [
      { month: "Nov", availability: 85.8, missedValue: 8.1 },
      { month: "Dec", availability: 86.4, missedValue: 7.9 },
      { month: "Jan", availability: 87.0, missedValue: 7.7 },
      { month: "Feb", availability: 87.4, missedValue: 7.5 },
      { month: "Mar", availability: 87.8, missedValue: 7.4 },
      { month: "Apr", availability: 88.1, missedValue: 7.2 },
    ],
  },
};

export function getDashboardMockData(updatedAt = new Date().toISOString()): DashboardData {
  return {
    updatedAt,
    ...baseDashboardData,
  };
}
