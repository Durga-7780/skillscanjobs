import { Bar, BarChart, Cell, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

const BAR_COLORS = ["#2dd4bf", "#fb7185", "#f59e0b", "#60a5fa"];
const PIE_COLORS = ["#2dd4bf", "#fb7185"];

export default function AnalyticsOverview({ analysis, historyCount, uploadedCount }) {
  const barData = [
    { name: "Match", value: analysis?.match_analysis?.match_percentage || 0 },
    { name: "ATS", value: analysis?.ats_analysis?.ats_score || 0 },
    { name: "Keyword", value: analysis?.match_analysis?.keyword_match_score || 0 },
    { name: "Experience", value: analysis?.match_analysis?.experience_match || 0 }
  ];

  const matchedSkills = analysis?.match_analysis?.matched_skills?.length || 0;
  const missingSkills = analysis?.match_analysis?.missing_skills?.length || 0;
  const pieData = [
    { name: "Matched Skills", value: matchedSkills || 1 },
    { name: "Missing Skills", value: missingSkills || 0 }
  ];

  return (
    <div className="grid gap-6 xl:grid-cols-2">
      <div className="glass-panel rounded-3xl p-6 shadow-soft">
        <div className="flex items-center justify-between">
          <p className="section-title">Score Breakdown</p>
          <span className="text-sm text-slate-400">{historyCount} analyses tracked</span>
        </div>
        <div className="mt-6 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={barData}>
              <XAxis dataKey="name" stroke="#94a3b8" />
              <YAxis stroke="#94a3b8" />
              <Tooltip
                contentStyle={{
                  background: "#0f172a",
                  border: "1px solid rgba(148, 163, 184, 0.14)",
                  borderRadius: "16px"
                }}
              />
              <Bar dataKey="value" radius={[12, 12, 0, 0]}>
                {barData.map((entry, index) => (
                  <Cell key={entry.name} fill={BAR_COLORS[index % BAR_COLORS.length]} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="glass-panel rounded-3xl p-6 shadow-soft">
        <div className="flex items-center justify-between">
          <p className="section-title">Skill Coverage</p>
          <span className="text-sm text-slate-400">{uploadedCount} uploads observed</span>
        </div>
        <div className="mt-6 h-72">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie data={pieData} dataKey="value" nameKey="name" innerRadius={70} outerRadius={100} paddingAngle={4}>
                {pieData.map((entry, index) => (
                  <Cell key={entry.name} fill={PIE_COLORS[index % PIE_COLORS.length]} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{
                  background: "#0f172a",
                  border: "1px solid rgba(148, 163, 184, 0.14)",
                  borderRadius: "16px"
                }}
              />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}

