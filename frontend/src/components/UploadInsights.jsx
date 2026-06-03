export default function UploadInsights({ uploadedFileName, uploadedAt, resumeText, analysis, historyCount, uploadCount }) {
  const parsedSkills = Object.values(analysis?.resume_data?.skills || {}).reduce((count, skills) => count + skills.length, 0);

  return (
    <div className="glass-panel rounded-3xl p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <p className="section-title">Upload Overview</p>
        <span className="text-sm text-slate-400">Recent document status</span>
      </div>
      <div className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <InfoCard label="Uploaded File" value={uploadedFileName || "No file yet"} />
        <InfoCard label="Uploaded At" value={uploadedAt ? new Date(uploadedAt).toLocaleString() : "Not uploaded"} />
        <InfoCard label="Documents Uploaded" value={`${uploadCount}`} />
        <InfoCard label="Resume Length" value={`${resumeText?.trim() ? resumeText.trim().split(/\s+/).length : 0} words`} />
        <InfoCard label="Tracked Analyses" value={`${historyCount}`} />
      </div>
      <div className="mt-4 rounded-3xl border border-slate-800 bg-slate-950/70 px-4 py-4 text-sm text-slate-300">
        Parsed skills detected: <span className="font-semibold text-white">{parsedSkills}</span>
      </div>
    </div>
  );
}

function InfoCard({ label, value }) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-950/70 px-4 py-4">
      <p className="text-xs uppercase tracking-[0.25em] text-slate-500">{label}</p>
      <p className="mt-2 text-sm font-semibold text-white">{value}</p>
    </div>
  );
}
