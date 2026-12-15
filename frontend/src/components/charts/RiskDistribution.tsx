import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import type { Region } from "../../types";

interface RiskDistributionProps {
  regions: Region[];
}

export default function RiskDistribution({
  regions,
}: RiskDistributionProps) {
  const stable = regions.filter(
    (region) => region.classification === "stable"
  ).length;

  const moderate = regions.filter(
    (region) => region.classification === "moderate"
  ).length;

  const significant = regions.filter(
    (region) => region.classification === "significant"
  ).length;

  const total = regions.length;

  const riskData = [
    {
      name: "Stable",
      value: stable,
      color: "#10b981",
    },
    {
      name: "Moderate screening",
      value: moderate,
      color: "#f59e0b",
    },
    {
      name: "High screening",
      value: significant,
      color: "#ef4444",
    },
  ];

  return (
    <div className="risk-content">
      <div className="recharts-donut">
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={riskData}
              dataKey="value"
              innerRadius={43}
              outerRadius={58}
              paddingAngle={1}
              stroke="none"
            >
              {riskData.map((entry) => (
                <Cell key={entry.name} fill={entry.color} />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                background: "#08131f",
                border: "1px solid #315063",
                borderRadius: 3,
                fontSize: 13,
                padding: "10px 12px",
              }}
            />
          </PieChart>
        </ResponsiveContainer>

        <div>
          <strong>{total}</strong>
          <span>REGIONS</span>
        </div>
      </div>

      <div className="risk-stats">
        {riskData.map((item) => (
          <div key={item.name}>
            <span>
              <i style={{ background: item.color }} />
              {item.name}
            </span>

            <strong>
              {item.value}{" "}
              <small>
                {total > 0
                  ? `${((item.value / total) * 100).toFixed(1)}%`
                  : "0.0%"}
              </small>
            </strong>
          </div>
        ))}
      </div>
    </div>
  );
}