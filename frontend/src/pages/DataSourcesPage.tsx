import { Activity, CheckCircle2, Clock3, Database, ExternalLink, Server, WifiOff } from "lucide-react";
import PanelHeading from "../components/ui/PanelHeading";
import { dataSources } from "../data/demoData";
import { API_BASE_URL } from "../services/api";

export default function DataSourcesPage() {
  return (
    <div className="dashboard page-stack">
      <div className="source-summary">
        <div><Database size={18}/><span>REGISTERED DATASETS<strong>{dataSources.length}</strong></span></div>
        <div><CheckCircle2 size={18}/><span>READY FOR DISPLAY<strong>{dataSources.filter((item) => item.status === "ready").length}</strong></span></div>
        <div><Server size={18}/><span>API CONFIGURATION<strong>{API_BASE_URL}</strong></span></div>
        <div><Activity size={18}/><span>DATA MODE<strong>SYNTHETIC DEMO</strong></span></div>
      </div>
      <section className="panel">
        <PanelHeading eyebrow="PROVENANCE & AVAILABILITY" title="Dataset Registry" description="Measurement definitions, update status, and synthetic-data classification"/>
        <div className="source-table">
          <div className="source-head"><span>DATASET</span><span>STATUS</span><span>TYPE / COVERAGE</span><span>UNITS</span><span>CADENCE</span><span>PROVENANCE</span></div>
          {dataSources.map((source) => <div className="source-row" key={source.id}>
            <div><Database size={17}/><span><strong>{source.name}</strong><small>{source.provider}</small></span></div>
            <span className={`source-status ${source.status}`}>{source.status === "ready" ? <CheckCircle2 size={12}/> : source.status === "processing" ? <Clock3 size={12}/> : <WifiOff size={12}/>} {source.status.toUpperCase()}</span>
            <span>{source.type}<small>{source.coverage}</small></span>
            <strong>{source.units}</strong>
            <span>{source.cadence}</span>
            <span className={source.synthetic ? "synthetic-tag" : "reference-tag"}>{source.synthetic ? "SYNTHETIC" : "REFERENCE"}</span>
          </div>)}
        </div>
      </section>
      <section className="panel metadata-note">
        <Server size={20}/><div><h3>FastAPI integration prepared</h3><p>The frontend API service reads <code>VITE_API_BASE_URL</code> and defaults to <code>http://localhost:8000</code>. Demo records remain isolated in <code>src/data/demoData.ts</code>, so a live backend can replace them without changing presentation components.</p></div><ExternalLink size={16}/>
      </section>
    </div>
  );
}
