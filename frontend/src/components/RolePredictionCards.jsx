export default function RolePredictionCards({ roles = [] }) {
  return (
    <div className="glass-panel rounded-3xl p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <p className="section-title">Role Predictions</p>
        <span className="text-sm text-slate-400">Confidence-backed suggestions</span>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-3">
        {(roles.length ? roles : [{ role: "No predictions yet", confidence: 0 }]).map((role) => (
          <div key={role.role} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
            <p className="font-display text-xl text-white">{role.role}</p>
            <p className="mt-2 text-sm text-slate-400">{role.confidence}% confidence</p>
            <div className="mt-4 h-2 overflow-hidden rounded-full bg-slate-800">
              <div className="h-full rounded-full bg-gradient-to-r from-teal-300 to-cyan-400" style={{ width: `${role.confidence}%` }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

