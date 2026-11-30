import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

// InsightCharts needs no Vite configuration: no plugin, no alias, no optimizeDeps entry.
export default defineConfig({ plugins: [react()] });
