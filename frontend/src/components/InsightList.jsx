export default function InsightList({ title, items, emptyLabel = "No insights yet." }) {
  return (
    <div className="glass-panel rounded-3xl p-6 shadow-soft">
      <p className="section-title">{title}</p>
      <div className="mt-5 space-y-3">
        {(items?.length ? items : [emptyLabel]).map((item) => (
          <div key={item} className="rounded-2xl border border-slate-800 bg-slate-900/60 px-4 py-3 text-sm text-slate-200">
            {item}
          </div>
        ))}
      </div>
    </div>
  );
}

