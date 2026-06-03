export default function MetricCard({ label, value, accent = "from-ocean to-emerald-300", suffix = "%" }) {
  return (
    <div className="glass-panel rounded-3xl p-5 shadow-soft">
      <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{label}</p>
      <div className="mt-5 flex items-end gap-3">
        <span className={`bg-gradient-to-r ${accent} bg-clip-text font-display text-5xl font-bold text-transparent`}>
          {value}
        </span>
        <span className="pb-2 text-sm text-slate-400">{suffix}</span>
      </div>
    </div>
  );
}

