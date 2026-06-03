export default function CircularScore({ label, score, color = "#2dd4bf" }) {
  const safeScore = Math.max(0, Math.min(100, score || 0));
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (safeScore / 100) * circumference;

  return (
    <div className="glass-panel rounded-3xl p-6 shadow-soft">
      <p className="text-sm uppercase tracking-[0.3em] text-slate-400">{label}</p>
      <div className="mt-6 flex items-center justify-center">
        <div className="relative h-40 w-40">
          <svg className="h-40 w-40 -rotate-90" viewBox="0 0 160 160">
            <circle cx="80" cy="80" r={radius} fill="none" stroke="rgba(148, 163, 184, 0.2)" strokeWidth="12" />
            <circle
              cx="80"
              cy="80"
              r={radius}
              fill="none"
              stroke={color}
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-display text-4xl font-bold text-white">{safeScore}</span>
            <span className="text-xs uppercase tracking-[0.25em] text-slate-400">percent</span>
          </div>
        </div>
      </div>
    </div>
  );
}

