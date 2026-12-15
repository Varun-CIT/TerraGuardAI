import { ScanLine } from "lucide-react";
import { Outlet } from "react-router";
import Sidebar from "./Sidebar";
import Header from "./Header";

export default function AppLayout() {
  return (
    <div className="app-shell">
      <Sidebar/>
      <main>
        <Header/>
        <div className="demo-banner"><ScanLine size={13}/><strong>DEMO DATA — SYNTHETIC MEASUREMENTS</strong><span>Visualizations are for platform demonstration only and do not represent current satellite observations.</span></div>
        <Outlet/>
      </main>
    </div>
  );
}
