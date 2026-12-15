import { Area, CartesianGrid, ComposedChart, Legend, Line, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { TimeMeasurement } from "../../types";

export default function TemporalChart({ data, height = 238 }: { data: TimeMeasurement[]; height?: number }) {
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer>
        <ComposedChart data={data} margin={{ top: 18, right: 22, left: -8, bottom: 5 }}>
          <defs>
            <linearGradient id="displacementArea" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#10b981" stopOpacity={0.24}/>
              <stop offset="72%" stopColor="#10b981" stopOpacity={0.035}/>
              <stop offset="100%" stopColor="#10b981" stopOpacity={0}/>
            </linearGradient>
            <filter id="lineGlow" x="-20%" y="-50%" width="140%" height="200%">
              <feGaussianBlur stdDeviation="2" result="blur"/>
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <CartesianGrid stroke="#1b2c3d" strokeDasharray="2 5" vertical={false}/>
          <XAxis dataKey="date" stroke="#53677b" tick={{ fontSize: 12 }} tickLine={false} axisLine={false}/>
          <YAxis stroke="#53677b" tick={{ fontSize: 12 }} tickLine={false} axisLine={false} unit=" mm"/>
          <Tooltip contentStyle={{ background: "rgba(6, 15, 25, .96)", border: "1px solid #315063", borderRadius: 3, fontSize: 13, boxShadow: "0 18px 45px #000b", padding: "12px 14px" }} labelStyle={{ color: "#d8e3eb", marginBottom: 8, fontWeight: 600 }}/>
          <Legend iconType="line" wrapperStyle={{ fontSize: 12, color: "#8ea0b2", paddingTop: 8 }}/>
          <Area type="monotone" dataKey="displacement" fill="url(#displacementArea)" stroke="none" legendType="none" tooltipType="none"/>
          <Line type="monotone" dataKey="displacement" name="LOS displacement" stroke="#18c992" strokeWidth={2.5} dot={{ r: 2, fill: "#07120f", strokeWidth: 2 }} activeDot={{ r: 5 }} style={{ filter: "url(#lineGlow)" }}/>
          <Line type="monotone" dataKey="baseline" name="Regional baseline" stroke="#728296" strokeWidth={1.5} strokeDasharray="5 5" dot={false}/>
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  );
}
