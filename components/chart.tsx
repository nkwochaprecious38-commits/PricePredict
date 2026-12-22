"use client";
import { Bar, BarChart, CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

export function Chart({ data, type, label }: { data: { x: string; y: number }[]; type: "line" | "bar"; label: string }) {
  const axes = <><CartesianGrid stroke="#04382414" vertical={false} /><XAxis dataKey="x" fontSize={12} /><YAxis fontSize={12} width={60} /><Tooltip /></>;
  return (
    <div className="h-60" aria-label={label}>
      <ResponsiveContainer>
        {type === "bar"
          ? <BarChart data={data}>{axes}<Bar dataKey="y" name={label} fill="#34a417" radius={[4, 4, 0, 0]} /></BarChart>
          : <LineChart data={data}>{axes}<Line dataKey="y" name={label} stroke="#043824" strokeWidth={2} /></LineChart>}
      </ResponsiveContainer>
    </div>
  );
}
