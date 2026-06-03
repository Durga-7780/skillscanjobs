export default function ActivityTimeline({ uploadedFileName, uploadedAt, history = [], uploadedDocuments = [] }) {
  const items = [];

  uploadedDocuments.slice(0, 6).forEach((document) => {
    items.push({
      id: `upload-${document.id}`,
      title: `Uploaded ${document.fileName}`,
      subtitle: document.uploadedAt ? new Date(document.uploadedAt).toLocaleString() : "Just now"
    });
  });

  if (!uploadedDocuments.length && uploadedFileName) {
    items.push({
      id: `upload-${uploadedAt || uploadedFileName}`,
      title: `Uploaded ${uploadedFileName}`,
      subtitle: uploadedAt ? new Date(uploadedAt).toLocaleString() : "Just now"
    });
  }

  history.slice(0, 6).forEach((item) => {
    items.push({
      id: item.id,
      title: `${item.candidate_name || "Candidate"} analyzed for ${item.top_role || "role match"}`,
      subtitle: item.created_at ? new Date(item.created_at).toLocaleString() : "Saved analysis"
    });
  });

  return (
    <div className="glass-panel rounded-3xl p-6 shadow-soft">
      <div className="flex items-center justify-between">
        <p className="section-title">Activity Timeline</p>
        <span className="text-sm text-slate-400">Uploads and analysis events</span>
      </div>
      <div className="mt-6 space-y-4">
        {(items.length ? items : [{ id: "empty", title: "No activity yet", subtitle: "Upload a document to begin tracking." }]).map((item, index) => (
          <div key={item.id} className="flex gap-4">
            <div className="flex flex-col items-center">
              <div className="h-3 w-3 rounded-full bg-teal-300" />
              {index < items.length - 1 ? <div className="mt-2 h-full min-h-10 w-px bg-slate-700" /> : null}
            </div>
            <div className="rounded-3xl border border-slate-800 bg-slate-950/70 px-4 py-3">
              <p className="text-sm font-semibold text-white">{item.title}</p>
              <p className="mt-1 text-sm text-slate-400">{item.subtitle}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
