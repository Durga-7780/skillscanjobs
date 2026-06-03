export default function HistoryPanel({ items = [] }) {
  return (
    <div className="glass-panel rounded-3xl p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <p className="section-title">Saved History</p>
        <span className="text-sm text-slate-400">Latest user analyses</span>
      </div>
      <div className="mt-5 space-y-3">
        {(items.length
          ? items
          : [{ id: "empty", candidate_name: "No history yet", top_role: "Run an analysis", match_percentage: 0, ats_score: 0, created_at: new Date().toISOString() }]
        ).map((item) => (
          <div key={item.id} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-4">
            <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-semibold text-white">{item.candidate_name || "Unnamed Candidate"}</p>
                <p className="mt-1 text-sm text-slate-400">{item.top_role || "Role pending"}</p>
              </div>
              <div className="flex gap-3 text-sm text-slate-300">
                <span>Match {item.match_percentage}%</span>
                <span>ATS {item.ats_score}%</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

