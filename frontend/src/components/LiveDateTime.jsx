import { useEffect, useState } from "react";

export default function LiveDateTime() {
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(timer);
  }, []);

  return (
    <div className="glass-panel rounded-3xl px-5 py-3 text-right shadow-soft">
      <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Current Time</p>
      <p className="mt-1 font-display text-lg font-semibold text-white">{now.toLocaleTimeString()}</p>
      <p className="text-sm text-slate-300">{now.toLocaleDateString(undefined, { dateStyle: "full" })}</p>
    </div>
  );
}

