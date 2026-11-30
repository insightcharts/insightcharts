import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BarChart, Insight, InsightProvider, LineChart, type InsightSpec } from "insightcharts";

const shares = [
  { country: "Norway", share: 98 },
  { country: "Brazil", share: 89 },
  { country: "Canada", share: 68 },
];

const churn = [
  { month: "2024-01", churn: 4.2 },
  { month: "2024-04", churn: 3.4 },
  { month: "2024-08", churn: 2.6 },
  { month: "2024-12", churn: 2.1 },
];

// The same kind of component as a JSON spec, e.g. one returned by an API or written by a model.
const spec: InsightSpec = {
  type: "stat-row",
  title: "Orders rose 12% in October to 24,900",
  items: [
    { label: "Orders", value: 24900, delta: 0.122, deltaLabel: "vs September" },
    { label: "Return rate", value: 0.114, format: "percent", delta: "+0.9 pts", deltaLabel: "vs September" },
  ],
  note: "Illustrative data",
};

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <InsightProvider>
      <main style={{ maxWidth: 760, margin: "40px auto", padding: "0 20px", display: "grid", gap: 40, fontFamily: "system-ui, sans-serif" }}>
        <BarChart data={shares} x="country" y="share" format="{value}%" theme="editorial" title="Renewables supplied 98% of Norway's electricity in 2023" source="Illustrative figures" />
        <LineChart data={churn} x="month" y="churn" format="{value}%" title="Monthly churn fell from 4.2% to 2.1% in 2024" note="Illustrative data" />
        <Insight spec={spec} />
      </main>
    </InsightProvider>
  </StrictMode>,
);
