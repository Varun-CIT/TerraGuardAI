import { Activity, BarChart3, BrainCircuit, Database, FileText, LayoutDashboard, Map, Satellite, Shield } from "lucide-react";
import { NavLink } from "react-router";
import BrandMark from "../brand/BrandMark";
import { getMeasurements, regions } from "../../data/demoData";
import { downloadRegionReport } from "../../utils/report";

const items = [
  { to: "/", label: "Overview", icon: LayoutDashboard, end: true },
  { to: "/monitoring-map", label: "Monitoring Map", icon: Map },
  { to: "/ai-risk-analysis", label: "AI Risk Analysis", icon: BrainCircuit },
  { to: "/temporal-analytics", label: "Temporal Analytics", icon: BarChart3 },
  { to: "/reports", label: "Reports", icon: FileText },
  { to: "/data-sources", label: "Data Sources", icon: Database },
];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <div className="brand">
        <BrandMark className="brand-mark"/>
        <div className="brand-wordmark"><div><strong>TerraGuard</strong><em>AI</em></div><small>EARTH INTELLIGENCE</small></div>
      </div>
      <nav>
        <p>WORKSPACE</p>
        {items.map(({ to, label, icon: Icon, end }) => (
          <NavLink key={to} to={to} end={end} className={({ isActive }) => isActive ? "active" : ""}>
            <Icon size={17}/><span>{label}</span>
          </NavLink>
        ))}
      </nav>
      <div className="sidebar-bottom">
        <div className="system-card">
          <div className="system-head"><span><i/>SYSTEM STATUS</span><b>DEMO READY</b></div>
          <div className="system-row"><span>API target</span><strong>localhost:8000</strong></div>
          <div className="system-row"><span>Display mode</span><strong>Synthetic</strong></div>
        </div>
        <button className="report-button" onClick={() => downloadRegionReport(regions[0], getMeasurements(regions[0].id))}>
          <FileText size={16}/> Generate Report <Activity size={14}/>
        </button>
        <div className="version"><Shield size={8}/> TERRAGUARD AI · v2.4.1 · <Satellite size={8}/></div>
      </div>
    </aside>
  );
}
