import ActivityLog from "../components/activity/ActivityLog";
import MonitoringMap from "../components/map/MonitoringMap";
import PanelHeading from "../components/ui/PanelHeading";

export default function MonitoringMapPage() {
  return (
    <div className="dashboard page-stack">
      <section className="panel">
        <PanelHeading eyebrow="INTERACTIVE SPATIAL ANALYSIS" title="Deformation Monitoring Network" description="Select a monitoring point to inspect synthetic line-of-sight deformation measurements"/>
        <MonitoringMap fullHeight/>
      </section>
      <section className="panel" id="activity">
        <PanelHeading eyebrow="SEARCHABLE EVENT REGISTER" title="Monitoring Activity Log" description="Filter by region, site code, or preliminary screening classification"/>
        <ActivityLog/>
      </section>
    </div>
  );
}
