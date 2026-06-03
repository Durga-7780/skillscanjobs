import AdminShell from "../components/AdminShell";
import GovernanceStatePanel from "../components/GovernanceStatePanel";
import useGovernanceView from "../hooks/useGovernanceView";

export default function AdminActivityLogsPage() {
  const { data, loading, error } = useGovernanceView("admin", "activity-logs");
  const records = data?.records || [];

  return (
    <AdminShell
      breadcrumb={data?.breadcrumb || "Admin / Audit Logs"}
      title={data?.title || "Platform activity logs"}
      description={
        data?.description ||
        "Login-adjacent actions, document events, and user-driven activity are centralized here for executive and administrative review."
      }
    >
      {loading || error ? (
        <GovernanceStatePanel loading={loading} error={error} emptyLabel="No audit events available." />
      ) : (
        <div className="rounded-[32px] bg-white p-6 shadow-soft md:p-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h3 className="font-display text-3xl font-bold text-slate-900">{data?.section_title || "Recent audit events"}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-500">
              {data?.section_description ||
                "Review changes affecting authentication, access policy, and document handling across the admin workspace."}
            </p>
          </div>
          <div className="rounded-[24px] bg-sky-50 px-4 py-3 text-sm text-sky-700">{data?.summary || "Streaming latest 24-hour activity"}</div>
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
    </AdminShell>
  );
}
