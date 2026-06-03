import CEOShell from "../components/CEOShell";
import GovernanceStatePanel from "../components/GovernanceStatePanel";
import useGovernanceView from "../hooks/useGovernanceView";

export default function CEOOverviewPage() {
  const { data, loading, error } = useGovernanceView("ceo", "overview");
  const records = data?.records || [];

  return (
    <CEOShell
      breadcrumb={data?.breadcrumb || "CEO / Executive Overview"}
      title={data?.title || "Executive overview"}
      description={
        data?.description ||
        "Consolidated operational, governance, and document intelligence signals for executive decision-making."
      }
      actionLabel={data?.action_label || "Export Brief"}
    >
      {loading || error ? (
        <GovernanceStatePanel loading={loading} error={error} emptyLabel="No executive metrics available." />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          {records.map((item) => (
            <article key={item.id} className="rounded-[32px] bg-white p-6 shadow-soft">
              <p className="text-sm uppercase tracking-[0.25em] text-amber-700">{item.owner}</p>
              <h3 className="mt-4 font-display text-4xl font-bold text-slate-900">{item.title}</h3>
              <p className="mt-3 text-sm leading-7 text-slate-600">{item.description}</p>
              <p className="mt-6 text-sm font-semibold text-slate-500">{item.subtitle}</p>
            </article>
          ))}
        </div>
      )}
    </CEOShell>
  );
}
