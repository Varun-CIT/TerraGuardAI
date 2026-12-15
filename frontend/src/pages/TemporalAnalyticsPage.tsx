import { useEffect, useState } from "react";
import { CalendarDays, CheckCircle2, Download } from "lucide-react";

import TemporalChart from "../components/charts/TemporalChart";
import PanelHeading from "../components/ui/PanelHeading";

import { terraGuardApi } from "../services/api";
import type { Region, TimeMeasurement } from "../types";

export default function TemporalAnalyticsPage() {
  const [regions, setRegions] = useState<Region[]>([]);
  const [regionId, setRegionId] = useState("");
  const [measurements, setMeasurements] = useState<TimeMeasurement[]>([]);

  const [range, setRange] = useState("18");
  const [exported, setExported] = useState(false);

  const [loadingRegions, setLoadingRegions] = useState(true);
  const [loadingMeasurements, setLoadingMeasurements] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // 1. Fetch regions from FastAPI
  useEffect(() => {
    let cancelled = false;

    async function fetchRegions() {
      try {
        setLoadingRegions(true);
        setError(null);

        const data = await terraGuardApi.getRegions();

        if (cancelled) return;

        setRegions(data);

        if (data.length > 0) {
          setRegionId(data[0].id);
        }
      } catch (err) {
        if (!cancelled) {
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load regions."
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingRegions(false);
        }
      }
    }

    fetchRegions();

    return () => {
      cancelled = true;
    };
  }, []);

  // 2. Fetch measurements whenever the selected region changes
  useEffect(() => {
    if (!regionId) return;

    let cancelled = false;

    async function fetchMeasurements() {
      try {
        setLoadingMeasurements(true);
        setError(null);

        const data = await terraGuardApi.getMeasurements(regionId);

        if (cancelled) return;

        // Apply the selected range to backend measurements
        const filtered =
          range === "6"
            ? data.slice(-4)
            : range === "12"
              ? data.slice(-7)
              : data;

        setMeasurements(filtered);
      } catch (err) {
        if (!cancelled) {
          setMeasurements([]);
          setError(
            err instanceof Error
              ? err.message
              : "Unable to load measurements."
          );
        }
      } finally {
        if (!cancelled) {
          setLoadingMeasurements(false);
        }
      }
    }

    fetchMeasurements();

    return () => {
      cancelled = true;
    };
  }, [regionId, range]);

  // 3. Find selected region
  const region =
    regions.find((item) => item.id === regionId) ?? null;

  // 4. Reset export notification
  useEffect(() => {
    if (!exported) return;

    const timer = window.setTimeout(
      () => setExported(false),
      6000
    );

    return () => window.clearTimeout(timer);
  }, [exported]);

  // 5. Export currently displayed measurements
  const exportCsv = () => {
    if (!region || measurements.length === 0) return;

    setExported(true);

    const escape = (value: string | number) =>
      `"${String(value).replaceAll('"', '""')}"`;

    const header = [
      "date",
      "region",
      "displacement_mm",
      "deformation_rate_mm_per_year",
      "screening_classification",
      "screening_score",
    ];

    const rows = measurements.map((measurement) => [
      measurement.date,
      region.name,
      measurement.displacement,
      region.deformationRate,
      region.classification,
      region.screeningScore,
    ]);

    const csv = [header, ...rows]
      .map((row) => row.map(escape).join(","))
      .join("\r\n");

    const blob = new Blob(
      [`\uFEFF${csv}`],
      { type: "text/csv;charset=utf-8" }
    );

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = `terraguard-${region.id}-${range}-month-series.csv`;

    document.body.appendChild(link);
    link.click();
    link.remove();

    window.setTimeout(
      () => URL.revokeObjectURL(url),
      1000
    );
  };

  return (
    <div className="dashboard page-stack">

      {/* TEMPORAL ANALYTICS */}
      <section className="panel analytics-hero">

        <PanelHeading
          eyebrow="MULTI-TEMPORAL INSAR ANALYSIS"
          title="Ground Deformation Time Series"
          description="Cumulative line-of-sight displacement and regional baseline comparison"
        />

        {/* TOOLBAR */}
        <div className="analytics-toolbar">

          <label>
            MONITORED REGION

            <select
              value={regionId}
              onChange={(event) =>
                setRegionId(event.target.value)
              }
              disabled={loadingRegions}
            >
              {regions.map((item) => (
                <option value={item.id} key={item.id}>
                  {item.name}
                </option>
              ))}
            </select>
          </label>

          <label>
            DATE RANGE

            <select
              value={range}
              onChange={(event) =>
                setRange(event.target.value)
              }
            >
              <option value="6">Last 6 months</option>
              <option value="12">Last 12 months</option>
              <option value="18">Last 18 months</option>
            </select>
          </label>

          <span>
            <CalendarDays size={15} />
            Synthetic observations · 12-day nominal cadence
          </span>

          <button
            onClick={exportCsv}
            disabled={loadingMeasurements || measurements.length === 0}
          >
            {exported ? (
              <>
                <CheckCircle2 size={15} />
                CSV Downloaded
              </>
            ) : (
              <>
                <Download size={15} />
                Export CSV
              </>
            )}
          </button>

        </div>

        {/* CHART */}
        <div className="large-chart">

          {loadingRegions || loadingMeasurements ? (
            <div className="empty-state">
              Loading temporal measurements...
            </div>
          ) : measurements.length > 0 ? (
            <TemporalChart
              data={measurements}
              height={460}
            />
          ) : (
            <div className="empty-state">
              No measurements available for this region.
            </div>
          )}

        </div>

      </section>

      {/* METRICS */}
      <div className="metric-strip">

        <div>
          <span>CURRENT LOS VELOCITY</span>
          <strong>
            {region ? region.deformationRate.toFixed(1) : "—"}
            <small> mm/yr</small>
          </strong>
        </div>

        <div>
          <span>VELOCITY ACCELERATION</span>
          <strong>
            {region ? region.acceleration.toFixed(1) : "—"}
            <small> mm/yr²</small>
          </strong>
        </div>

        <div>
          <span>MEDIAN COHERENCE</span>
          <strong>
            {region ? region.coherence.toFixed(2) : "—"}
          </strong>
        </div>

        <div>
          <span>SCREENING CONFIDENCE</span>
          <strong>
            {region ? region.screeningScore : "—"}
            <small>%</small>
          </strong>
        </div>

      </div>

      {/* ERROR */}
      {error && (
        <div className="panel" style={{ padding: "16px" }}>
          {error}
        </div>
      )}

      {/* EXPORT NOTIFICATION */}
      {exported && region && (
        <div
          className="toast export-toast"
          role="status"
          aria-live="polite"
        >
          <CheckCircle2 size={18} />
          CSV downloaded for {region.name}
        </div>
      )}

    </div>
  );
}