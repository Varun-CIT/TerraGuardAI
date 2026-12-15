import type { LucideIcon } from "lucide-react";

export default function KpiCard({ icon: Icon, label, value, unit, delta, tone }: { icon: LucideIcon; label: string; value: string; unit?: string; delta: string; tone: string }) {
  return (
    <article className="kpi-card">
      <div className={`kpi-icon ${tone}`}><Icon size={18}/></div>
      <div className="kpi-label">{label}</div>
      <div className="kpi-value">{value}<span>{unit}</span></div>
      <div className={`kpi-delta ${tone}`}><span className="trend-dot"/> {delta}</div>
    </article>
  );
}
