import { useState } from "react";
import { AlertTriangle, BrainCircuit, Gauge, ShieldAlert } from "lucide-react";
import AiScreeningPanel from "../components/ai/AiScreeningPanel";
import KpiCard from "../components/dashboard/KpiCard";
import PanelHeading from "../components/ui/PanelHeading";
import { regions } from "../data/demoData";

export default function AiRiskPage() {
  const [selectedId, setSelectedId] = useState(regions[0].id);
  const selected = regions.find((item) => item.id === selectedId) ?? regions[0];
  return (
    <div className="dashboard page-stack">
      <div className="kpi-grid three">
        <KpiCard icon={BrainCircuit} label="PATTERNS SCREENED" value="1,842" delta="Last analysis cycle" tone="green"/>
        <KpiCard icon={AlertTriangle} label="ACCELERATION FLAGS" value="9" delta="3 require review" tone="amber"/>
        <KpiCard icon={ShieldAlert} label="HIGH SCREENING" value="12" delta="Preliminary only" tone="red"/>
      </div>
      <div className="ai-page-grid">
        <section className="panel region-index">
          <PanelHeading eyebrow="REGION QUEUE" title="Screening Priority"/>
          <div className="region-list">{[...regions].sort((a,b) => b.screeningScore - a.screeningScore).map((region) => <button key={region.id} className={selectedId === region.id ? "active" : ""} onClick={() => setSelectedId(region.id)}><i className={region.classification}/><span><strong>{region.name}</strong><small>{region.deformationRate.toFixed(1)} mm/yr · {region.classification}</small></span><b>{region.screeningScore}</b></button>)}</div>
        </section>
        <section className="panel ai-detail">
          <AiScreeningPanel region={selected}/>
          <div className="model-metadata"><Gauge size={16}/><div><span>SCREENING MODEL CONTEXT</span><p>Demonstration inference based on synthetic velocity, acceleration, coherence, and seasonal residual features. Human expert review is required.</p></div></div>
        </section>
      </div>
    </div>
  );
}
