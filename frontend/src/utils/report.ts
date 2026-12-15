import type { Region, TimeMeasurement } from "../types";

const reportBrandMark = `<svg viewBox="0 0 64 64" aria-hidden="true"><defs><linearGradient id="tgA" x1="10" y1="7" x2="55" y2="57" gradientUnits="userSpaceOnUse"><stop stop-color="#45e6bd"/><stop offset=".58" stop-color="#10b981"/><stop offset="1" stop-color="#0e8b78"/></linearGradient><linearGradient id="tgB" x1="18" y1="19" x2="49" y2="47" gradientUnits="userSpaceOnUse"><stop stop-color="#67e8f9"/><stop offset="1" stop-color="#22b8cf"/></linearGradient></defs><path d="M32 4.5 55 13v17.4c0 13.7-8.8 24.3-23 30.1C17.8 54.7 9 44.1 9 30.4V13L32 4.5Z" fill="#091b25" stroke="url(#tgA)" stroke-width="2.4" stroke-linejoin="round"/><path d="M17 39.5c5.1-4 10.1-5.9 15-5.9s9.9 1.9 15 5.9M20.5 45c4-2.7 7.8-4 11.5-4s7.5 1.3 11.5 4M25 50c2.4-1.3 4.7-2 7-2s4.6.7 7 2" fill="none" stroke="url(#tgA)" stroke-width="2.2" stroke-linecap="round"/><path d="M13.5 35.2C15.5 19.8 26.6 11.7 40 14c7.5 1.3 11.4 6.4 11.1 13.3" fill="none" stroke="url(#tgB)" stroke-width="1.8" stroke-linecap="round"/><path d="m46.8 15.1 4.1 2.4-2.4 4.1-4.1-2.4 2.4-4.1Z" fill="#67e8f9"/><circle cx="14.1" cy="35.2" r="2.3" fill="#45e6bd"/><path d="M24.5 27.8c2.1-3.7 4.6-5.5 7.5-5.5s5.4 1.8 7.5 5.5" fill="none" stroke="#d9fff4" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/></svg>`;

function escapeHtml(value: string) {
  return value.replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;" })[character] ?? character);
}

export function downloadRegionReport(region: Region, measurements: TimeMeasurement[]) {
  const points = measurements.map((item, index) => {
    const x = 35 + index * (630 / Math.max(measurements.length - 1, 1));
    const y = 45 + (Math.abs(item.displacement) / 22) * 150;
    return `${x},${y}`;
  }).join(" ");
  const rows = measurements.map((item) => `<tr><td>${escapeHtml(item.date)}</td><td>${item.displacement.toFixed(1)} mm</td><td>${item.baseline.toFixed(1)} mm</td></tr>`).join("");
  const documentHtml = `<!doctype html><html><head><meta charset="utf-8"><title>TerraGuard Intelligence Report</title><style>
  body{font:14px Inter,Arial,sans-serif;color:#172233;max-width:900px;margin:40px auto;padding:0 30px}header{border-bottom:3px solid #10b981;padding-bottom:18px}.report-brand{display:flex;align-items:center;gap:11px}.report-brand svg{width:42px;height:42px}.report-name strong{display:block;font-size:19px;letter-spacing:-.4px}.report-name strong i{color:#0e9f79;font-style:normal}.report-name small{display:block;margin-top:4px;font-size:8px;letter-spacing:1.8px}.report-label{margin-left:auto;color:#5f7180;font-size:10px;font-weight:700;letter-spacing:1.5px}.report-meta{margin-top:14px;color:#607085;font-size:11px}h1{margin:0 0 8px}small{color:#607085}.banner{background:#fff4d6;border:1px solid #e0b950;padding:10px;margin:22px 0;font-weight:bold}.grid{display:grid;grid-template-columns:repeat(4,1fr);gap:12px}.metric{border:1px solid #ccd5de;padding:14px}.metric b{display:block;font-size:22px;margin-top:6px}.chart{margin:25px 0;border:1px solid #ccd5de;padding:15px}table{border-collapse:collapse;width:100%}th,td{text-align:left;border-bottom:1px solid #d9e0e6;padding:9px}.disclaimer{margin-top:25px;padding:14px;background:#edf2f5;font-size:12px;line-height:1.5}</style></head><body>
  <header><div class="report-brand">${reportBrandMark}<div class="report-name"><strong>TerraGuard <i>AI</i></strong><small>EARTH INTELLIGENCE</small></div><div class="report-label">INTELLIGENCE REPORT</div></div><div class="report-meta">Generated ${new Date().toUTCString()} · Region ${escapeHtml(region.id.toUpperCase())}</div></header>
  <div class="banner">DEMO DATA — SYNTHETIC MEASUREMENTS</div><h2>${escapeHtml(region.name)}</h2><p>${escapeHtml(region.location)}</p>
  <div class="grid"><div class="metric">LOS velocity<b>${region.deformationRate.toFixed(1)} mm/yr</b></div><div class="metric">Acceleration<b>${region.acceleration.toFixed(1)} mm/yr²</b></div><div class="metric">Screening class<b>${escapeHtml(region.classification)}</b></div><div class="metric">Screening score<b>${region.screeningScore}%</b></div></div>
  <div class="chart"><h3>Cumulative LOS displacement</h3><svg viewBox="0 0 700 230" width="100%"><line x1="35" y1="205" x2="680" y2="205" stroke="#94a3b8"/><line x1="35" y1="35" x2="35" y2="205" stroke="#94a3b8"/><polyline points="${points}" fill="none" stroke="#10b981" stroke-width="3"/></svg></div>
  <h3>Measurement series</h3><table><thead><tr><th>Date</th><th>LOS displacement</th><th>Regional baseline</th></tr></thead><tbody>${rows}</tbody></table>
  <div class="disclaimer"><strong>Scientific use disclaimer:</strong> This report contains synthetic demonstration measurements and AI-assisted preliminary screening. It is not a certified geological hazard assessment, geological risk prediction, or substitute for qualified field investigation.</div>
  </body></html>`;
  const blob = new Blob([documentHtml], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = `terraguard-${region.id}-intelligence-report.html`;
  anchor.click();
  URL.revokeObjectURL(url);
}
