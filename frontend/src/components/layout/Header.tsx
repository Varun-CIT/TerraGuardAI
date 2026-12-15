import { Bell, CalendarDays, ChevronDown, Search, Satellite } from "lucide-react";
import { useLocation, useNavigate } from "react-router";
import { regions } from "../../data/demoData";
import BrandMark from "../brand/BrandMark";

const titles: Record<string, { eyebrow: string; title: string; suffix: string }> = {
  "/": { eyebrow: "COMMAND CENTER / OVERVIEW", title: "Geospatial Intelligence", suffix: "Overview" },
  "/monitoring-map": { eyebrow: "SPATIAL INTELLIGENCE / MAP", title: "Deformation Monitoring", suffix: "Network" },
  "/ai-risk-analysis": { eyebrow: "SCREENING / AI ANALYSIS", title: "AI-Assisted Anomaly", suffix: "Screening" },
  "/temporal-analytics": { eyebrow: "MEASUREMENTS / TIME SERIES", title: "Temporal Deformation", suffix: "Analytics" },
  "/reports": { eyebrow: "INTELLIGENCE / EXPORTS", title: "Intelligence Report", suffix: "Center" },
  "/data-sources": { eyebrow: "SYSTEM / PROVENANCE", title: "Data Sources", suffix: "& Metadata" },
};

export default function Header() {
  const location = useLocation();
  const navigate = useNavigate();
  const heading = titles[location.pathname] ?? titles["/"];

  const handleSearch = (value: string) => {
    const region = regions.find((item) => item.name.toLowerCase().includes(value.toLowerCase()));
    if (region && value.length > 2) navigate(`/monitoring-map?region=${region.id}`);
  };

  return (
    <header>
      <div className="header-identity">
        <BrandMark className="header-mark"/>
        <div className="title-block">
          <p>{heading.eyebrow}</p>
          <h1>{heading.title} <span>{heading.suffix}</span></h1>
        </div>
      </div>
      <div className="header-actions">
        <label className="search"><Search size={16}/><input placeholder="Search monitored regions…" onChange={(event) => handleSearch(event.target.value)}/><kbd>⌘ K</kbd></label>
        <button className="date"><CalendarDays size={15}/> Jan 2024 — Jul 2025 <ChevronDown size={13}/></button>
        <div className="data-status"><div className="sat-icon"><Satellite size={17}/><i/></div><span>DATA STATUS<strong>SYNTHETIC · READY</strong></span></div>
        <button className="bell" aria-label="Notifications"><Bell size={17}/><i/></button>
        <button className="profile"><span>AK</span><div><strong>Dr. Aria Kim</strong><small>Lead Geoscientist</small></div><ChevronDown size={12}/></button>
      </div>
    </header>
  );
}
