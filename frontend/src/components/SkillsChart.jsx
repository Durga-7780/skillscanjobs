import { Bar, BarChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const COLORS = ["#2dd4bf", "#fb7185", "#f59e0b"];

export default function SkillsChart({ matched = [], missing = [], keywords = 0 }) {
  const data = [
    { name: "Matched Skills", value: matched.length },
    { name: "Missing Skills", value: missing.length },
    { name: "Keyword Score", value: keywords }
  ];

  return (
    <div className="glass-panel rounded-3xl p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <p className="section-title">Gap Snapshot</p>
        <span className="text-sm text-slate-400">ATS-aligned indicators</span>
      </div>
      <div className="mt-6 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" stroke="#94a3b8" />
            <YAxis stroke="#94a3b8" />
            <Tooltip
              cursor={{ fill: "rgba(148, 163, 184, 0.1)" }}
              contentStyle={{
                background: "#0f172a",
                border: "1px solid rgba(148, 163, 184, 0.14)",
                borderRadius: "16px"
              }}
            />
            <Bar dataKey="value" radius={[14, 14, 0, 0]}>
              {data.map((entry, index) => (
                <Cell key={entry.name} fill={COLORS[index]} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

