"use client";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, BarChart, Bar, XAxis, YAxis } from "recharts";
import { formatTRY } from "@/lib/format";

const COLORS = ["#3b82f6", "#a855f7", "#22c55e", "#f59e0b", "#ef4444", "#06b6d4", "#8b5cf6"];

export function CategoryPie({ data }: { data: { category: string; total: number }[] }) {
  const chartData = data.map((d) => ({ name: d.category, value: d.total }));
  if (chartData.length === 0) return <p className="p-6 text-sm text-zinc-500">Bu ay harcama yok.</p>;
  return (
    <ResponsiveContainer width="100%" height={260}>
      <PieChart>
        <Pie data={chartData} dataKey="value" nameKey="name" outerRadius={90} label>
          {chartData.map((_, i) => (
            <Cell key={i} fill={COLORS[i % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip formatter={(v: number) => formatTRY(v)} />
      </PieChart>
    </ResponsiveContainer>
  );
}

export function MonthlyBar({ data }: { data: { month: string; total: number }[] }) {
  return (
    <ResponsiveContainer width="100%" height={260}>
      <BarChart data={data}>
        <XAxis dataKey="month" tickFormatter={(m: string) => m.slice(5)} />
        <YAxis tickFormatter={(v: number) => `${(v / 1000).toFixed(0)}B`} />
        <Tooltip formatter={(v: number) => formatTRY(v)} />
        <Bar dataKey="total" radius={[8, 8, 0, 0]} fill="#3b82f6" />
      </BarChart>
    </ResponsiveContainer>
  );
}
