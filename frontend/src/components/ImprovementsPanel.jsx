export default function ImprovementsPanel({ analysis, onDownload }) {
  const improvementData = analysis?.improvement_suggestions;
  const ats = analysis?.ats_analysis;

  return (
    <div className="glass-panel rounded-3xl p-6 shadow-soft">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="section-title">Improvement Engine</p>
          <p className="mt-2 text-sm text-slate-400">Rewrite bullets, missing keywords, and ATS fixes in one place.</p>
        </div>
        <button
          type="button"
          onClick={onDownload}
          className="rounded-full border border-teal-300/40 bg-teal-300/10 px-5 py-2 text-sm font-semibold text-teal-200"
        >
          Download Improved PDF
        </button>
      </div>

      <div className="mt-6 grid gap-4 lg:grid-cols-3">
        <InfoBlock title="Bullet Rewrites" items={improvementData?.bullet_rewrites} />
        <InfoBlock title="Missing Keywords" items={improvementData?.missing_keywords} />
        <InfoBlock title="ATS Improvements" items={ats?.improvements} />
      </div>

      <div className="mt-6 rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
        <p className="text-xs uppercase tracking-[0.3em] text-slate-500">Resume Rewrite</p>
        <p className="mt-3 text-sm leading-7 text-slate-200">{improvementData?.resume_rewrite || "No rewrite generated yet."}</p>
      </div>
    </div>
  );
}

function InfoBlock({ title, items = [] }) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-950/70 p-4">
      <p className="text-sm font-semibold text-white">{title}</p>
      <div className="mt-4 space-y-3">
        {(items.length ? items : ["No items yet."]).map((item) => (
          <div key={item} className="rounded-2xl bg-slate-900 px-3 py-3 text-sm text-slate-300">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

