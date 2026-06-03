import { NavLink, Navigate, Route, Routes, useLocation } from "react-router-dom";

import DashboardPage from "./pages/DashboardPage";
import ResultsPage from "./pages/ResultsPage";
import ATSScannerPage from "./pages/ATSScannerPage";
import UploadPage from "./pages/UploadPage";
import AdminActivityLogsPage from "./pages/AdminActivityLogsPage";
import AdminNetworkPage from "./pages/AdminNetworkPage";
import CEOActivityLogsPage from "./pages/CEOActivityLogsPage";
import CEONetworkPage from "./pages/CEONetworkPage";
import CEOOverviewPage from "./pages/CEOOverviewPage";
import LiveDateTime from "./components/LiveDateTime";

const navItems = [
  { to: "/", label: "Upload" },
  { to: "/ats-scanner", label: "ATS Scanner" },
  { to: "/dashboard", label: "Dashboard" },
  { to: "/results", label: "Results" }
];

export default function App() {
  const location = useLocation();
  const isAdminRoute = location.pathname.startsWith("/admin");
  const isCeoRoute = location.pathname.startsWith("/ceo");

  if (isAdminRoute) {
    return (
      <Routes>
        <Route path="/admin" element={<Navigate to="/admin/network" replace />} />
        <Route path="/admin/network" element={<AdminNetworkPage />} />
        <Route path="/admin/activity-logs" element={<AdminActivityLogsPage />} />
        <Route path="*" element={<Navigate to="/admin/network" replace />} />
      </Routes>
    );
  }

  if (isCeoRoute) {
    return (
      <Routes>
        <Route path="/ceo" element={<Navigate to="/ceo/overview" replace />} />
        <Route path="/ceo/overview" element={<CEOOverviewPage />} />
        <Route path="/ceo/network" element={<CEONetworkPage />} />
        <Route path="/ceo/activity-logs" element={<CEOActivityLogsPage />} />
        <Route path="*" element={<Navigate to="/ceo/overview" replace />} />
      </Routes>
    );
  }

  return (
    <main className="min-h-screen bg-aura px-4 py-6 text-white md:px-8 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="mb-8 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-teal-300">Job Scan Platform</p>
            <h1 className="mt-3 font-display text-3xl font-bold md:text-5xl">Resume Intelligence Command Center</h1>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-slate-300">
              Upload resumes, compare them against job descriptions, generate ATS-ready rewrites, and track user
              history through a production-style dashboard.
            </p>
          </div>
          <div className="flex flex-col items-stretch gap-4 lg:items-end">
            <LiveDateTime />
            <nav className="glass-panel flex flex-wrap gap-2 rounded-full p-2 shadow-soft">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === "/"}
                  className={({ isActive }) =>
                    `rounded-full px-4 py-2 text-sm font-semibold transition ${
                      isActive ? "bg-sand text-ink" : "text-slate-300 hover:bg-white/10"
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
            </nav>
          </div>
        </header>

        <Routes>
          <Route path="/" element={<UploadPage />} />
          <Route path="/ats-scanner" element={<ATSScannerPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/results" element={<ResultsPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </main>
  );
}
