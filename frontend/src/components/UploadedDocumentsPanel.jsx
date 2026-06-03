export default function UploadedDocumentsPanel({ items = [] }) {
  return (
    <div className="glass-panel rounded-3xl p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <p className="section-title">Uploaded Documents</p>
        <span className="text-sm text-slate-400">{items.length} saved in database</span>
      </div>
      <div className="mt-5 space-y-3">
        {(items.length
          ? items
          : [{ id: "empty", fileName: "No uploaded documents yet", uploadedAt: "", candidateName: "" }]
        ).map((item) => (
          <div key={item.id} className="rounded-3xl border border-slate-800 bg-slate-950/70 p-4">
            <div className="flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="font-semibold text-white">{item.fileName}</p>
                <p className="mt-1 text-sm text-slate-400">{item.candidateName || "Candidate name unavailable"}</p>
              </div>
              <p className="text-sm text-slate-300">
                {item.uploadedAt ? new Date(item.uploadedAt).toLocaleString() : "Not uploaded yet"}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

