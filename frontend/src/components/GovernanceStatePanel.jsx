export default function GovernanceStatePanel({ loading, error, emptyLabel = "No records available." }) {
  if (loading) {
    return <div className="rounded-[32px] bg-white px-6 py-8 text-sm text-slate-500 shadow-soft">Loading workspace data...</div>;
  }

  if (error) {
    return <div className="rounded-[32px] bg-white px-6 py-8 text-sm text-rose-600 shadow-soft">{error}</div>;
  }

  return <div className="rounded-[32px] bg-white px-6 py-8 text-sm text-slate-500 shadow-soft">{emptyLabel}</div>;
}
