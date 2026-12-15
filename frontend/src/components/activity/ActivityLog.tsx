import { useEffect, useMemo, useState } from "react";
import { Filter, Search } from "lucide-react";
import { terraGuardApi } from "../../services/api";
import type { ActivityRecord, RiskLevel } from "../../types";

export default function ActivityLog({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [activities, setActivities] = useState<ActivityRecord[]>([]);
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<"all" | RiskLevel>("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch activity records from FastAPI
  useEffect(() => {
    let cancelled = false;

    terraGuardApi
      .getActivity()
      .then((data) => {
        if (!cancelled) {
          setActivities(data);
        }
      })
      .catch(() => {
        if (!cancelled) {
          setError("Unable to load monitoring activity.");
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

  // Search and filter activity records
  const rows = useMemo(
    () =>
      activities
        .filter(
          (item) =>
            (filter === "all" || item.classification === filter) &&
            (item.region.toLowerCase().includes(query.toLowerCase()) ||
              item.code.toLowerCase().includes(query.toLowerCase()))
        )
        .slice(0, compact ? 4 : undefined),
    [activities, query, filter, compact]
  );

  if (loading) {
    return <div className="empty-state">Loading monitoring activity...</div>;
  }

  if (error) {
    return <div className="empty-state">{error}</div>;
  }

  return (
    <div className="activity-log">
      {!compact && (
        <div className="log-toolbar">
          <label>
            <Search size={15} />
            <input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search region or code..."
            />
          </label>

          <div className="filter-control">
            <Filter size={14} />

            <select
              value={filter}
              onChange={(event) =>
                setFilter(event.target.value as typeof filter)
              }
            >
              <option value="all">All classifications</option>
              <option value="stable">Stable</option>
              <option value="moderate">Moderate</option>
              <option value="significant">Significant</option>
            </select>
          </div>
        </div>
      )}

      <div className="activity-table">
        <div className="table-head">
          <span>REGION</span>
          <span>DEFORMATION RATE</span>
          <span>CLASSIFICATION</span>
          <span>UPDATED</span>
        </div>

        {rows.map((item) => (
          <div className="table-row" key={item.id}>
            <span>
              <i className={item.classification} />
              <b>
                {item.region}
                <small>{item.code}</small>
              </b>
            </span>

            <strong>
              {item.deformationRate > 0 ? "+" : ""}
              {item.deformationRate.toFixed(1)} mm/yr
            </strong>

            <span className={`classification ${item.classification}`}>
              {item.classification === "significant"
                ? "Significant"
                : item.classification[0].toUpperCase() +
                  item.classification.slice(1)}
            </span>

            <time>
              {new Date(item.timestamp).toLocaleString("en", {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </time>
          </div>
        ))}

        {!rows.length && (
          <div className="empty-state">
            No monitoring events match the current filters.
          </div>
        )}
      </div>
    </div>
  );
}