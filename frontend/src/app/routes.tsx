import { createBrowserRouter } from "react-router";
import AppLayout from "../components/layout/AppLayout";
import OverviewPage from "../pages/OverviewPage";
import MonitoringMapPage from "../pages/MonitoringMapPage";
import AiRiskPage from "../pages/AiRiskPage";
import TemporalAnalyticsPage from "../pages/TemporalAnalyticsPage";
import ReportsPage from "../pages/ReportsPage";
import DataSourcesPage from "../pages/DataSourcesPage";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: AppLayout,
    children: [
      { index: true, Component: OverviewPage },
      { path: "monitoring-map", Component: MonitoringMapPage },
      { path: "ai-risk-analysis", Component: AiRiskPage },
      { path: "temporal-analytics", Component: TemporalAnalyticsPage },
      { path: "reports", Component: ReportsPage },
      { path: "data-sources", Component: DataSourcesPage },
      { path: "*", Component: OverviewPage },
    ],
  },
]);
