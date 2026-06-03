import { NavLink } from "react-router-dom";

export const ceoLinks = [
  { to: "/ceo/overview", label: "Executive Overview" },
  { to: "/ceo/network", label: "Network Posture" },
  { to: "/ceo/activity-logs", label: "Activity Logs" }
];

function CEONavItem({ to, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center justify-between rounded-[20px] px-4 py-4 text-sm font-semibold transition ${
          isActive
            ? "bg-[#1f1402] text-white shadow-[0_18px_35px_rgba(120,53,15,0.18)]"
            : "text-slate-600 hover:bg-amber-50 hover:text-slate-900"
        }`
      }
    >
      <span>{label}</span>
      <span className="h-2.5 w-2.5 rounded-full bg-current opacity-70" />
    </NavLink>
  );
}

export default function CEOShell({ breadcrumb, title, description, actionLabel, children }) {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top_right,_rgba(251,191,36,0.16),_transparent_24%),linear-gradient(180deg,_#fffaf0_0%,_#f6efe1_100%)] text-slate-900">
      <header className="bg-[#1c1408] px-5 py-5 text-white md:px-8">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center gap-4">
            <div className="rounded-[22px] bg-white px-5 py-3 text-[#1f2937] shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-amber-600">Midwest</p>
              <p className="font-display text-2xl font-extrabold leading-none">Limited</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-amber-200/70">Executive command visibility</p>
              <h1 className="mt-2 font-display text-2xl font-bold">Midwest Executive Portal</h1>
              <p className="text-sm text-amber-100/80">CEO workspace</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-amber-50">Board review in 12m</span>
            <span className="rounded-full border border-white/10 px-5 py-2">CEO User</span>
            <button
              type="button"
              className="rounded-full border border-white/10 px-5 py-2 font-semibold text-white transition hover:bg-white/10"
            >
              Sign out
            </button>
          </div>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1600px] gap-6 px-5 py-7 lg:grid-cols-[300px_minmax(0,1fr)] md:px-8">
        <aside className="rounded-[34px] bg-white/95 p-5 shadow-soft">
          <div className="rounded-[28px] bg-amber-700 px-5 py-6 text-white">
            <p className="text-xs uppercase tracking-[0.35em] text-amber-100">Current scope</p>
            <p className="mt-3 text-3xl font-bold">Enterprise</p>
            <p className="mt-2 text-sm leading-6 text-amber-50">Board-ready operational, risk, and access posture across all plants.</p>
          </div>

          <nav className="mt-5 grid gap-3">
            {ceoLinks.map((item) => (
              <CEONavItem key={item.to} to={item.to} label={item.label} />
            ))}
          </nav>

          <div className="mt-6 rounded-[28px] border border-dashed border-amber-200 px-5 py-5 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">Executive restrictions</p>
            <p className="mt-2 leading-6">Strategic oversight with cross-plant visibility and read-mostly governance controls.</p>
          </div>
        </aside>

        <section className="space-y-6">
          <div className="px-1 text-sm text-slate-500">{breadcrumb}</div>

          <div className="rounded-[36px] bg-[linear-gradient(135deg,_#3f2a0c_0%,_#7c4a10_100%)] px-6 py-8 text-white shadow-soft md:px-8">
            <p className="text-xs uppercase tracking-[0.4em] text-amber-100">Executive decision support</p>
            <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-3xl">
                <h2 className="font-display text-4xl font-bold tracking-tight">{title}</h2>
                <p className="mt-4 text-base leading-8 text-amber-50">{description}</p>
              </div>
              {actionLabel ? (
                <button
                  type="button"
                  className="rounded-full bg-[#1f1402] px-6 py-3 text-sm font-semibold text-white transition hover:bg-black"
                >
                  {actionLabel}
                </button>
              ) : null}
            </div>
          </div>

          {children}
        </section>
      </div>
    </main>
  );
}
