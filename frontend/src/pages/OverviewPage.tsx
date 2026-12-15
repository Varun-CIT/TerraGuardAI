import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router";
import {
  Activity,
  AlertTriangle,
  MapPin,
  ScanLine,
} from "lucide-react";

import ActivityLog from "../components/activity/ActivityLog";
import AiScreeningPanel from "../components/ai/AiScreeningPanel";
import RiskDistribution from "../components/charts/RiskDistribution";
import TemporalChart from "../components/charts/TemporalChart";
import KpiCard from "../components/dashboard/KpiCard";
import MonitoringMap from "../components/map/MonitoringMap";
import PanelHeading from "../components/ui/PanelHeading";

import { terraGuardApi } from "../services/api";
import type { Region, TimeMeasurement } from "../types";

export default function OverviewPage() {
  const [searchParams] = useSearchParams();

  const [regions, setRegions] = useState<Region[]>([]);
  const [selected, setSelected] = useState<Region | null>(null);

  const [measurements, setMeasurements] = useState<TimeMeasurement[]>([]);

  const [regionsLoading, setRegionsLoading] = useState(true);
  const [measurementsLoading, setMeasurementsLoading] = useState(false);

  const [error, setError] = useState<string | null>(null);

  // 1. Fetch regions from FastAPI
  useEffect(() => {
    let cancelled = false;

    async function fetchRegions() {
      try {
        setRegionsLoading(true);
        setError(null);

        const data = await terraGuardApi.getRegions();

        if (cancelled) return;

        setRegions(data);

        const requestedRegionId = searchParams.get("region");

        const initialRegion =
          data.find((region) => region.id === requestedRegionId) ??
          data[0] ??
          null;

        setSelected(initialRegion);
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load regional data."
          );
        }
      } finally {
        if (!cancelled) {
          setRegionsLoading(false);
        }
      }
    }

    fetchRegions();

    return () => {
      cancelled = true;
    };
  }, []);

  // 2. Synchronize selection with the map URL
  useEffect(() => {
    const regionId = searchParams.get("region");

    if (!regionId) return;

    const matchingRegion = regions.find(
      (region) => region.id === regionId
    );

    if (matchingRegion && matchingRegion.id !== selected?.id) {
      setSelected(matchingRegion);
    }
  }, [searchParams, regions, selected?.id]);

  // 3. Fetch temporal measurements for the selected region
  useEffect(() => {
    if (!selected) return;

    let cancelled = false;

    async function fetchMeasurements() {
      try {
        setMeasurementsLoading(true);

        const data = await terraGuardApi.getMeasurements(selected!.id);

        if (!cancelled) {
          setMeasurements(data);
        }
      } catch (err) {
        if (!cancelled) {
          setMeasurements([]);
          console.error("Failed to fetch measurements:", err);
        }
      } finally {
        if (!cancelled) {
          setMeasurementsLoading(false);
        }
      }
    }

    fetchMeasurements();

    return () => {
      cancelled = true;
    };
  }, [selected?.id]);

  // 4. Calculate KPIs from backend region data
  const monitored = regions.length;

  const averageRate =
    monitored > 0
      ? regions.reduce(
          (total, region) => total + region.deformationRate,
          0
        ) / monitored
      : 0;

  const flaggedRegions = regions.filter(
    (region) => region.classification !== "stable"
  ).length;

  const highRisk = regions.filter(
    (region) => region.classification === "significant"
  ).length;

  const loading = regionsLoading;

  return (
    <div className="dashboard">

      {/* KPI CARDS */}
      <div className="kpi-grid">

        <KpiCard
          icon={MapPin}
          label="MONITORED REGIONS"
          value={loading ? "—" : monitored.toString()}
          delta="Backend region records"
          tone="green"
        />

        <KpiCard
          icon={Activity}
          label="AVG. DEFORMATION RATE"
          value={loading ? "—" : averageRate.toFixed(1)}
          unit="mm/yr"
          delta="Mean across monitored regions"
          tone="amber"
        />

        <KpiCard
          icon={ScanLine}
          label="SCREENING FLAGS"
          value={loading ? "—" : flaggedRegions.toString()}
          delta="Moderate + significant classifications"
          tone="amber"
        />

        <KpiCard
          icon={AlertTriangle}
          label="HIGH-SCREENING ZONES"
          value={loading ? "—" : highRisk.toString()}
          delta="Significant classifications"
          tone="red"
        />

      </div>

      {/* MAP SECTION */}
      <section className="map-card panel">

        <PanelHeading
          eyebrow="SPATIAL ANALYSIS"
          title="Deformation Monitoring Network"
          description="InSAR-derived line-of-sight displacement velocity · synthetic measurements"
          action={
            <Link className="text-action" to="/monitoring-map">
              Open full map →
            </Link>
          }
        />

        <MonitoringMap />

      </section>

      {/* TEMPORAL ANALYTICS + AI SCREENING */}
      <div className="analytics-grid">

        <section className="panel temporal-panel">

          <PanelHeading
            eyebrow="TEMPORAL ANALYTICS"
            title="Ground Deformation Over Time"
            action={
              <Link className="text-action" to="/temporal-analytics">
                Explore series →
              </Link>
            }
          />

          {measurementsLoading ? (
            <div className="empty-state">
              Loading temporal measurements...
            </div>
          ) : measurements.length > 0 ? (
            <TemporalChart
              data={measurements}
              height={315}
            />
          ) : (
            <div className="empty-state">
              No temporal measurements available.
            </div>
          )}

        </section>

        <section className="panel ai-panel">

          {selected ? (
            <AiScreeningPanel region={selected} />
          ) : (
            <div className="empty-state">
              {regionsLoading
                ? "Loading regional screening..."
                : "No region selected."}
            </div>
          )}

        </section>

      </div>

      {/* RISK DISTRIBUTION + ACTIVITY LOG */}
      <div className="bottom-grid">

        <section className="panel risk-panel">

          <PanelHeading
            eyebrow="PORTFOLIO SCREENING"
            title="Regional Risk Distribution"
          />

          <RiskDistribution regions={regions} />

        </section>

        <section className="panel activity-panel">

          <PanelHeading
            eyebrow="MONITORING LOG"
            title="Recent Activity"
            action={
              <Link
                className="text-action"
                to="/monitoring-map#activity"
              >
                View all →
              </Link>
            }
          />

          <ActivityLog compact />

        </section>

      </div>

      {/* BACKEND ERROR */}
      {error && (
        <div className="panel" style={{ padding: "16px", marginTop: "16px" }}>
          Backend connection error: {error}
        </div>
      )}

    </div>
  );
}