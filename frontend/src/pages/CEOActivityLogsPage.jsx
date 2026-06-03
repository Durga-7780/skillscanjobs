import CEOShell from "../components/CEOShell";
import GovernanceStatePanel from "../components/GovernanceStatePanel";
import useGovernanceView from "../hooks/useGovernanceView";

export default function CEOActivityLogsPage() {
  const { data, loading, error } = useGovernanceView("ceo", "activity-logs");
  const records = data?.records || [];

  return (
    <CEOShell
      breadcrumb={data?.breadcrumb || "CEO / Activity Logs"}
      title={data?.title || "Executive activity logs"}
      description={
        data?.description ||
        "Board-level events, major policy changes, and sensitive document actions surfaced in one executive timeline."
      }
    >
      {loading || error ? (
        <GovernanceStatePanel loading={loading} error={error} emptyLabel="No executive activity available." />
      ) : (
        <div className="rounded-[32px] bg-white p-6 shadow-soft md:p-8">
          <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <h3 className="font-display text-3xl font-bold text-slate-900">{data?.section_title || "Executive event stream"}</h3>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-500">
                {data?.section_description ||
                  "Trace the decisions and sensitive actions most likely to matter during executive and board review."}
              </p>
            </div>
            <div className="rounded-[24px] bg-amber-50 px-4 py-3 text-sm text-amber-700">{data?.summary || "Latest strategic activity"}</div>
          </div>

          <div className="mt-8 grid gap-4">
            {records.map((item) => (
              <article key={item.id} className="rounded-[24px] border border-slate-200 px-5 py-5">
                <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="text-lg font-semibold text-slate-900">{item.title}</p>
                    <p className="mt-2 text-sm text-slate-600">{item.description}</p>
                  </div>
                  <div className="min-w-[180px] rounded-[20px] bg-slate-50 px-4 py-3 text-sm text-slate-600">
                    <p className="font-semibold text-slate-900">{item.owner}</p>
                    <p className="mt-1">{item.timestamp}</p>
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
