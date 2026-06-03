import CEOShell from "../components/CEOShell";
import GovernanceStatePanel from "../components/GovernanceStatePanel";
import useGovernanceView from "../hooks/useGovernanceView";

export default function CEONetworkPage() {
  const { data, loading, error } = useGovernanceView("ceo", "network");
  const records = data?.records || [];

  return (
    <CEOShell
      breadcrumb={data?.breadcrumb || "CEO / Network Posture"}
      title={data?.title || "Network posture"}
      description={
        data?.description ||
        "Executive visibility into network trust boundaries, critical risk states, and external access exposure."
      }
      actionLabel={data?.action_label || "View Risk Pack"}
    >
      {loading || error ? (
        <GovernanceStatePanel loading={loading} error={error} emptyLabel="No network posture data available." />
      ) : (
        <div className="rounded-[32px] bg-white p-6 shadow-soft md:p-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="font-display text-3xl font-bold text-slate-900">{data?.section_title || "Enterprise network posture"}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-500">
                {data?.section_description || "Summarized view of the most important network segments requiring executive attention."}
              </p>
            </div>
            <div className="rounded-[24px] bg-amber-50 px-4 py-3 text-sm text-amber-700">{data?.summary || "Risk review snapshot"}</div>
          </div>

          <div className="mt-8 grid gap-4">
            {records.map((item) => (
              <article key={item.id} className="rounded-[24px] border border-slate-200 bg-slate-50 px-5 py-5">
                <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                  <div>
                    <p className="text-lg font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-1 text-sm text-slate-500">{item.subtitle}</p>
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-sm">
                    <span className="rounded-full bg-white px-4 py-2 text-slate-700 shadow-sm">{item.owner}</span>
                    <span className="rounded-full bg-amber-100 px-4 py-2 font-semibold text-amber-700">{item.status}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </CEOShell>
  );
}
