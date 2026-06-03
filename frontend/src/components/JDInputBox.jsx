export default function JDInputBox({ value, onChange }) {
  return (
    <div className="glass-panel rounded-[32px] p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <p className="section-title">Job Description</p>
        <span className="text-xs uppercase tracking-[0.3em] text-slate-500">ATS context</span>
      </div>
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="mt-5 min-h-[300px] w-full rounded-3xl border border-slate-800 bg-slate-950/70 p-5 text-sm text-slate-100 outline-none transition focus:border-coral/40"
        placeholder="Paste a target JD to compare required skills, keywords, and role fit..."
      />
    </div>
  );
}

