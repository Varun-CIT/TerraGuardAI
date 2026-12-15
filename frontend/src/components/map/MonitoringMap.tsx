import {
  APIProvider,
  Map,
  AdvancedMarker,
} from "@vis.gl/react-google-maps";
import { useEffect, useMemo, useRef, useState } from "react";
import {
  Crosshair,
  Layers3,
  LocateFixed,
  Maximize2,
  Minus,
  Plus,
  Satellite,
} from "lucide-react";
import { useSearchParams } from "react-router";
import {
  terraGuardApi,
  getInSARHotspots,
} from "../../services/api";

import type {
  Region,
  RiskLevel,
  InSARHotspot,
} from "../../types";

const colors: Record<RiskLevel, string> = {
  stable: "#10b981",
  moderate: "#f59e0b",
  significant: "#ef4444",
};

const contourPaths = [
  "M-40 92 C90 20 158 145 274 88 S470 30 590 112 790 118 1080 18 1120 84",
  "M-30 126 C90 58 168 175 284 120 S472 62 606 145 804 150 1042 60 1110 118",
  "M-20 164 C104 96 180 210 300 154 S492 98 626 180 822 186 1048 99 1100 158",
  "M-10 205 C104 139 204 250 318 194 S512 138 648 219 838 225 1040 145 1090 202",
  "M18 252 C122 186 228 291 340 236 S536 182 670 260 856 270 1032 194 1082 246",
  "M6 306 C132 234 244 340 362 288 S554 230 690 310 868 324 1022 250 1080 302",
  "M-18 362 C116 290 264 392 382 342 S570 288 708 366 884 382 1020 310 1088 358",
  "M-42 421 C98 344 278 448 400 398 S592 344 730 422 900 438 1020 370 1110 416",
  "M-30 486 C118 406 292 508 420 458 S614 405 754 482 916 500 1028 432 1100 476",
  "M-22 550 C128 472 310 568 438 520 S636 469 778 544 930 562 1040 500 1100 538",
];

function mapPosition(region: Region) {
  return {
    x: 115 + ((region.coordinates[1] + 122) / 7) * 650,
    y: 58 + ((39 - region.coordinates[0]) / 7) * 485,
  };
}
function hotspotMapPosition(hotspot: InSARHotspot) {
  return {
    x: 80 + ((hotspot.longitude - 76.8) / (77.3 - 76.8)) * 840,
    y: 70 + ((28.7 - hotspot.latitude) / (28.7 - 28.3)) * 480,
  };
}

export default function MonitoringMap({
  fullHeight = false,
}: {
  fullHeight?: boolean;
}) {
  const [params, setParams] = useSearchParams();

  const [regions, setRegions] = useState<Region[]>([]);
  const [hotspots, setHotspots] = useState<InSARHotspot[]>([]);
const [selectedHotspot, setSelectedHotspot] =
  useState<InSARHotspot | null>(null);
const [insarLoading, setInsarLoading] = useState(true);
  const [selected, setSelected] = useState<Region | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const [zoom, setZoom] = useState(1);
  const [layersOpen, setLayersOpen] = useState(true);

  const [layers, setLayers] = useState({
    contours: true,
    hydrology: true,
    boundaries: true,
  });

  const shellRef = useRef<HTMLDivElement>(null);

  // Fetch monitoring regions from FastAPI
  useEffect(() => {
    let cancelled = false;

    terraGuardApi
      .getRegions()
      .then((data) => {
        if (cancelled) return;

        setRegions(data);

        const requested = data.find(
          (item) => item.id === params.get("region")
        );

        setSelected(requested ?? data[0] ?? null);
      })
      .catch(() => {
        if (!cancelled) {
          setError(
            "Unable to load monitoring regions from the backend."
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });

    return () => {
      cancelled = true;
    };
  }, []);
  // Fetch real InSAR hotspot data
useEffect(() => {
  let cancelled = false;

  getInSARHotspots()
    .then((data) => {
      if (cancelled) return;

      setHotspots(data.hotspots);
      setSelectedHotspot(data.hotspots[0] ?? null);
    })
    .catch((err) => {
      console.error("InSAR hotspot fetch failed:", err);
    })
    .finally(() => {
      if (!cancelled) {
        setInsarLoading(false);
      }
    });

  return () => {
    cancelled = true;
  };
}, []);

  // Calculate marker positions
  const points = useMemo(
    () =>
      regions.map((region) => ({
        region,
        ...mapPosition(region),
      })),
    [regions]
  );
  const hotspotPoints = useMemo(
  () =>
    hotspots.map((hotspot) => ({
      hotspot,
      ...hotspotMapPosition(hotspot),
    })),
  [hotspots]
);

  // Synchronize region selection with URL parameters
  useEffect(() => {
    const requested = regions.find(
      (item) => item.id === params.get("region")
    );

    if (requested && requested.id !== selected?.id) {
      setSelected(requested);
    }
  }, [params, regions, selected?.id]);

  // Select a monitoring region
  const selectRegion = (region: Region) => {
    setSelected(region);
    setParams({ region: region.id }, { replace: true });
  };

  // Toggle map layers
  const toggleLayer = (key: keyof typeof layers) => {
    setLayers((current) => ({
      ...current,
      [key]: !current[key],
    }));
  };

  // Loading state
  if (loading) {
    return (
      <div
        ref={shellRef}
        className={`geo-map-shell ${fullHeight ? "full-height" : ""}`}
      >
        <div className="map-loading">
          Loading monitoring regions...
        </div>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div
        ref={shellRef}
        className={`geo-map-shell ${fullHeight ? "full-height" : ""}`}
      >
        <div className="map-error">{error}</div>
      </div>
    );
  }

  // Empty data state
  if (!selected || regions.length === 0) {
    return (
      <div
        ref={shellRef}
        className={`geo-map-shell ${fullHeight ? "full-height" : ""}`}
      >
        <div className="map-loading">
          No monitoring regions are currently available.
        </div>
      </div>
    );
  }

  return (
    <div
      ref={shellRef}
      className={`geo-map-shell ${fullHeight ? "full-height" : ""}`}
    >
      <div className="terrain-viewport">
        <div
          className="terrain-surface"
          style={{ transform: `scale(${zoom})` }}
        >
          <div className="terrain-image" />

          <div className="google-map-container">
  <APIProvider apiKey={import.meta.env.VITE_GOOGLE_MAPS_API_KEY}>
    <Map
      defaultCenter={{ lat: 28.4595, lng: 77.0266 }}
      defaultZoom={10}
      mapTypeId="satellite"
      mapId="DEMO_MAP_ID"
      style={{ width: "100%", height: "100%" }}
      gestureHandling="greedy"
    >
      {hotspots.map((hotspot) => (
        <AdvancedMarker
          key={hotspot.clusterId}
          position={{
            lat: hotspot.latitude,
            lng: hotspot.longitude,
          }}
          onClick={() => setSelectedHotspot(hotspot)}
        >
          <div
            className="insar-marker"
            style={{
              backgroundColor:
                hotspot.signalType === "Positive"
                  ? "#f97316"
                  : "#38bdf8",
            }}
            title={`Hotspot ${hotspot.clusterId}`}
          />
        </AdvancedMarker>
      ))}
    </Map>
  </APIProvider>
</div>
        </div>
      </div>

      <div className="map-grid" />
      <div className="map-scanline" />
      <div className="map-reticle" aria-hidden="true">
        <span />
        <span />
      </div>

      <div className="geo-toolbar">
        <button
          title="Zoom in"
          onClick={() =>
            setZoom((value) =>
              Math.min(1.6, Number((value + 0.15).toFixed(2)))
            )
          }
        >
          <Plus size={18} />
        </button>

        <button
          title="Zoom out"
          onClick={() =>
            setZoom((value) =>
              Math.max(1, Number((value - 0.15).toFixed(2)))
            )
          }
        >
          <Minus size={18} />
        </button>

        <button title="Reset view" onClick={() => setZoom(1)}>
          <LocateFixed size={17} />
        </button>

        <button
          title="Fullscreen map"
          onClick={() => shellRef.current?.requestFullscreen()}
        >
          <Maximize2 size={17} />
        </button>
      </div>

      <div className={`layer-control ${layersOpen ? "open" : ""}`}>
        <button onClick={() => setLayersOpen((value) => !value)}>
          <Layers3 size={16} /> VISUAL LAYERS
        </button>

        {layersOpen && (
          <>
            <label>
              <input
                type="checkbox"
                checked={layers.contours}
                onChange={() => toggleLayer("contours")}
              />
              <span />
              Topographic contours
            </label>

            <label>
              <input
                type="checkbox"
                checked={layers.hydrology}
                onChange={() => toggleLayer("hydrology")}
              />
              <span />
              Hydrology network
            </label>

            <label>
              <input
                type="checkbox"
                checked={layers.boundaries}
                onChange={() => toggleLayer("boundaries")}
              />
              <span />
              Region boundaries
            </label>
          </>
        )}
      </div>

      <div className="legend floating">
        <span><i className="stable" />Stable</span>
        <span><i className="moderate" />Moderate</span>
        <span><i className="significant" />Significant</span>
      </div>

      <div className="coordinates">
        {selected.coordinates[0].toFixed(4)}° N ·{" "}
        {Math.abs(selected.coordinates[1]).toFixed(4)}° W
        <span>EPSG:4326</span>
      </div>

      <div className="map-intelligence-bar">
        <span><i /> LOCAL TERRAIN</span>
        <b>ILLUSTRATIVE GEOSPATIAL VISUALIZATION</b>
        <em>{Math.round(30 / zoom)} m / px</em>
      </div>

      <aside className="region-card">
        <div className="region-top">
          <span>SELECTED REGION</span>
          <Satellite size={15} />
        </div>

        <h3>
  {selectedHotspot
    ? `Hotspot ${selectedHotspot.clusterId}`
    : "No hotspot selected"}
</h3>

<p>
  {selectedHotspot
    ? `${selectedHotspot.latitude.toFixed(5)}° N, ${selectedHotspot.longitude.toFixed(5)}° E`
    : "Delhi-NCR InSAR monitoring"}
</p>

<div className="risk-pill significant">
  <i />
  PRELIMINARY INSAR CANDIDATE
</div>

{selectedHotspot && (
  <div className="hotspot-details">
    <p>
      <strong>Mean Residual LOS:</strong>{" "}
      {selectedHotspot.meanResidualLosCm.toFixed(3)} cm
    </p>

    <p>
      <strong>Peak Absolute LOS:</strong>{" "}
      {selectedHotspot.peakAbsoluteLosCm.toFixed(3)} cm
    </p>

    <p>
      <strong>Mean Coherence:</strong>{" "}
      {selectedHotspot.meanCoherence.toFixed(3)}
    </p>

    <p>
      <strong>Pixels:</strong> {selectedHotspot.pixels}
    </p>

    <p>
      <strong>Signal:</strong> {selectedHotspot.signalType}
    </p>
  </div>
)}

        <div className="region-metrics">
          <div>
            <span>LOS VELOCITY</span>
            <strong>
              {selected.deformationRate > 0 ? "+" : ""}
              {selected.deformationRate}
            </strong>
            <small>mm / year</small>
          </div>

          <div>
            <span>SCREENING SCORE</span>
            <strong>{selected.screeningScore}%</strong>
            <small>confidence</small>
          </div>
        </div>

        <div className="region-update">
          <span>Coherence</span>
          <strong>{selected.coherence.toFixed(2)}</strong>
        </div>

        <div className="region-update">
          <span>Last analysis</span>
          <strong>
            {new Date(selected.lastAnalyzed).toLocaleString()}
          </strong>
        </div>

       <p className="map-disclaimer">
  Real Sentinel-1 InSAR residual hotspot candidates for Delhi-NCR.
  Single 36-day observation pair. Preliminary signals only—not
  confirmed subsidence, validated risk, or a temporal trend.
</p>
        <button
          className="details"
          onClick={() =>
            setZoom((value) => (value === 1 ? 1.25 : 1))
          }
        >
          <Crosshair size={14} />
          {zoom === 1
            ? "Focus monitoring zone"
            : "Return to network view"}
        </button>
      </aside>

      <div className="osm-label">
        LOCAL TERRAIN MODEL · NO EXTERNAL MAP SERVICE
      </div>
    </div>
  );
}

export { colors };