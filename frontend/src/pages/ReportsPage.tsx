import { useMemo, useState } from "react";
import { CheckCircle2, Download, FileChartColumn, FileText, ShieldCheck } from "lucide-react";
import PanelHeading from "../components/ui/PanelHeading";
import { getMeasurements, regions } from "../data/demoData";
import { downloadRegionReport } from "../utils/report";
import BrandMark from "../components/brand/BrandMark";

export default function ReportsPage() {
  const [regionId, setRegionId] = useState(regions[0].id);
  const [includeMeasurements, setIncludeMeasurements] = useState(true);
  const [includeScreening, setIncludeScreening] = useState(true);
  const [includeChart, setIncludeChart] = useState(true);
  const [generated, setGenerated] = useState(false);
  const selected = useMemo(() => regions.find((item) => item.id === regionId) ?? regions[0], [regionId]);

  const generate = () => {
    downloadRegionReport(selected, getMeasurements(selected.id));
    setGenerated(true);
    window.setTimeout(() => setGenerated(false), 3500);
  };

  return (
    <div className="dashboard report-page">
      <section className="panel report-builder">
        <PanelHeading eyebrow="REPORT CONFIGURATION" title="Generate Intelligence Report" description="Create a portable HTML report containing synthetic measurements and preliminary screening results"/>
        <div className="report-form">
          <label className="field">MONITORED REGION<select value={regionId} onChange={(event) => setRegionId(event.target.value)}>{regions.map((region) => <option value={region.id} key={region.id}>{region.name} · {region.id.toUpperCase()}</option>)}</select></label>
          <fieldset><legend>REPORT CONTENTS</legend>
            <label><input type="checkbox" checked={includeMeasurements} onChange={(event) => setIncludeMeasurements(event.target.checked)}/><span><FileChartColumn size={17}/><b>Deformation measurements<small>LOS velocity series and measurement table</small></b></span></label>
            <label><input type="checkbox" checked={includeScreening} onChange={(event) => setIncludeScreening(event.target.checked)}/><span><ShieldCheck size={17}/><b>AI-assisted screening<small>Classification, confidence, and anomaly indicators</small></b></span></label>
            <label><input type="checkbox" checked={includeChart} onChange={(event) => setIncludeChart(event.target.checked)}/><span><FileText size={17}/><b>Temporal chart<small>Cumulative displacement visualization</small></b></span></label>
          </fieldset>
          <div className="report-notice"><strong>Required scientific disclaimer</strong><p>Every report identifies the dataset as synthetic and states that AI-assisted screening is not a certified geological hazard or risk prediction.</p></div>
          <button className="generate-button" onClick={generate} disabled={!includeMeasurements && !includeScreening && !includeChart}>{generated ? <><CheckCircle2 size={18}/> Report downloaded</> : <><Download size={18}/> Generate Intelligence Report</>}</button>
        </div>
      </section>
      <aside className="panel report-preview">
        <div className="paper">
          <div className="paper-head"><BrandMark className="mini-brand"/><b>TerraGuard <em>AI</em></b><span>INTELLIGENCE REPORT</span></div>
          <div className="paper-banner">DEMO DATA — SYNTHETIC MEASUREMENTS</div>
          <h2>{selected.name}</h2><p>{selected.location} · {selected.id.toUpperCase()}</p>
          <div className="paper-metrics"><div>LOS VELOCITY<strong>{selected.deformationRate.toFixed(1)} mm/yr</strong></div><div>SCREENING SCORE<strong>{selected.screeningScore}%</strong></div></div>
          <div className="paper-chart"><svg viewBox="0 0 300 90"><polyline points="0,8 35,14 70,18 105,27 140,36 175,42 210,56 245,64 280,82 300,86" fill="none" stroke="#10b981" strokeWidth="2"/>{[20,45,70].map((y) => <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="#dce4e9"/>)}</svg></div>
          <div className="paper-lines">{[1,2,3,4,5].map((item) => <i key={item}/>)}</div>
          <div className="paper-disclaimer">AI-assisted preliminary screening only. Not a certified geological hazard assessment.</div>
        </div>
      </aside>
    </div>
  );
}
