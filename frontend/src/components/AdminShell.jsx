import { NavLink } from "react-router-dom";

export const adminLinks = [
  { to: "/admin/network", label: "IP Configuration" },
  { to: "/admin/activity-logs", label: "Audit Logs" }
];

function AdminNavItem({ to, label }) {
  return (
    <NavLink
      to={to}
      className={({ isActive }) =>
        `flex items-center justify-between rounded-[20px] px-4 py-4 text-sm font-semibold transition ${
          isActive
            ? "bg-[#05091b] text-white shadow-[0_18px_35px_rgba(15,23,42,0.18)]"
            : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
        }`
      }
    >
      <span>{label}</span>
      <span className="h-2.5 w-2.5 rounded-full bg-current opacity-70" />
    </NavLink>
  );
}

export default function AdminShell({ breadcrumb, title, description, actionLabel, children }) {
  return (
    <main className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(59,130,246,0.14),_transparent_22%),linear-gradient(180deg,_#f7fafc_0%,_#eef3f8_100%)] text-slate-900">
      <header className="bg-[#0d1327] px-5 py-5 text-white md:px-8">
        <div className="mx-auto flex max-w-[1600px] flex-col gap-5 xl:flex-row xl:items-center xl:justify-between">
          <div className="flex items-center gap-4">
            <div className="rounded-[22px] bg-white px-5 py-3 text-[#1f2937] shadow-lg">
              <p className="text-xs font-semibold uppercase tracking-[0.32em] text-lime-600">Midwest</p>
              <p className="font-display text-2xl font-extrabold leading-none">Limited</p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Plant-wise document intelligence</p>
              <h1 className="mt-2 font-display text-2xl font-bold">Midwest Operations Portal</h1>
              <p className="text-sm text-slate-300">Admin workspace</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-sm">
            <span className="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-slate-200">Auto logout in 1m</span>
            <span className="rounded-full border border-white/10 px-5 py-2">Admin User</span>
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
          <div className="rounded-[28px] bg-slate-600 px-5 py-6 text-white">
            <p className="text-xs uppercase tracking-[0.35em] text-slate-200">Current scope</p>
            <p className="mt-3 text-3xl font-bold">All</p>
            <p className="mt-2 text-sm leading-6 text-slate-100">Governance, access, and system policy controls.</p>
          </div>

          <nav className="mt-5 grid gap-3">
            {adminLinks.map((item) => (
              <AdminNavItem key={item.to} to={item.to} label={item.label} />
            ))}
          </nav>

          <div className="mt-6 rounded-[28px] border border-dashed border-slate-200 px-5 py-5 text-sm text-slate-600">
            <p className="font-semibold text-slate-900">Role restrictions</p>
            <p className="mt-2 leading-6">Governance view with executive access to IP rules and platform activity traces.</p>
          </div>
        </aside>

        <section className="space-y-6">
          <div className="px-1 text-sm text-slate-500">{breadcrumb}</div>

          <div className="rounded-[36px] bg-[linear-gradient(135deg,_#1d2940_0%,_#2d3c58_100%)] px-6 py-8 text-white shadow-soft md:px-8">
            <p className="text-xs uppercase tracking-[0.4em] text-slate-300">Security and audit visibility</p>
            <div className="mt-4 flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="max-w-3xl">
                <h2 className="font-display text-4xl font-bold tracking-tight">{title}</h2>
                <p className="mt-4 text-base leading-8 text-slate-200">{description}</p>
              </div>
              {actionLabel ? (
                <button
                  type="button"
                  className="rounded-full bg-[#05091b] px-6 py-3 text-sm font-semibold text-white transition hover:bg-black"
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
