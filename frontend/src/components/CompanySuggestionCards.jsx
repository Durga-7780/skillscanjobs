export default function CompanySuggestionCards({ companies = [] }) {
  return (
    <div className="glass-panel rounded-3xl p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <p className="section-title">Company Suggestions</p>
        <span className="text-sm text-slate-400">Role-aligned hiring signals</span>
      </div>
      <div className="mt-5 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {(companies.length
          ? companies
          : [{ name: "No companies yet", role_fit: "Waiting for analysis", reason: "Run a resume analysis first." }]
        ).map((company) => (
          <div key={`${company.name}-${company.role_fit}`} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-5">
            <p className="font-display text-xl text-white">{company.name}</p>
            <p className="mt-2 text-sm font-semibold text-teal-300">{company.role_fit}</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">{company.reason}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

