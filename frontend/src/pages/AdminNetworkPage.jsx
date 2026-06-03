import AdminShell from "../components/AdminShell";
import GovernanceStatePanel from "../components/GovernanceStatePanel";
import useGovernanceView from "../hooks/useGovernanceView";

export default function AdminNetworkPage() {
  const { data, loading, error } = useGovernanceView("admin", "network");
  const records = data?.records || [];

  return (
    <AdminShell
      breadcrumb={data?.breadcrumb || "Admin / IP Configuration"}
      title={data?.title || "IP configuration"}
      description={
        data?.description ||
        "Allow, block, and review network sources for administrative access, document ingestion, and operator sessions."
      }
      actionLabel={data?.action_label || "Create IP"}
    >
      {loading || error ? (
        <GovernanceStatePanel loading={loading} error={error} emptyLabel="No IP rules available." />
      ) : (
        <div className="rounded-[32px] bg-white p-6 shadow-soft md:p-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <h3 className="font-display text-3xl font-bold text-slate-900">{data?.section_title || "Network source rules"}</h3>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-slate-500">
              {data?.section_description ||
                "Maintain allowlists and blocklists for trusted office ranges, partner tunnels, and remote admin endpoints."}
            </p>
          </div>
          <div className="rounded-[24px] bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {data?.summary || `${records.length} active rules across governance scope`}
          </div>
        </div>

        <div className="mt-8 grid gap-4">
          {records.map((rule) => (
            <article
              key={rule.id}
              className="rounded-[24px] border border-slate-200 bg-slate-50 px-5 py-5 transition hover:border-slate-300"
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <p className="text-lg font-semibold text-slate-900">{rule.title}</p>
                  <p className="mt-1 text-sm text-slate-500">{rule.subtitle}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 text-sm">
                  <span className="rounded-full bg-white px-4 py-2 text-slate-700 shadow-sm">{rule.owner}</span>
                  <span
                    className={`rounded-full px-4 py-2 font-semibold ${
                      rule.status === "Allowed"
                        ? "bg-emerald-100 text-emerald-700"
                        : rule.status === "Blocked"
                          ? "bg-rose-100 text-rose-700"
                          : "bg-amber-100 text-amber-700"
                    }`}
                  >
                    {rule.status}
                  </span>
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
