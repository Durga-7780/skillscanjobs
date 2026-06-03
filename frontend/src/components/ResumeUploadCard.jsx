import { useRef } from "react";

export default function ResumeUploadCard({ loading, onUpload, fileName, message }) {
  const inputRef = useRef(null);

  return (
    <div className="glass-panel rounded-[32px] p-8 shadow-soft">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="inline-flex rounded-full border border-coral/30 bg-coral/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.3em] text-coral">
            Upload Resume
          </span>
          <h2 className="mt-5 font-display text-3xl font-bold text-white">Parse PDF or DOCX into structured insights</h2>
          <p className="mt-3 max-w-2xl text-sm leading-7 text-slate-300">
            The parser extracts candidate details, projects, certifications, skills, and experience before the AI
            scoring flow begins.
          </p>
        </div>
        <button
          type="button"
          onClick={() => inputRef.current?.click()}
          className="rounded-full bg-sand px-6 py-3 font-semibold text-ink transition hover:scale-[1.02]"
        >
          {loading ? "Uploading..." : "Choose File"}
        </button>
      </div>
      <input
        ref={inputRef}
        type="file"
        accept=".pdf,.docx,.txt"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          if (file) {
            onUpload(file);
          }
        }}
      />
      {fileName ? (
        <div className="mt-6 rounded-3xl border border-emerald-400/20 bg-emerald-400/10 px-4 py-4">
          <p className="text-xs uppercase tracking-[0.3em] text-emerald-300">Uploaded Document</p>
          <p className="mt-2 text-sm font-semibold text-white">{fileName}</p>
          <p className="mt-1 text-sm text-slate-300">{message || "Resume uploaded successfully."}</p>
        </div>
      ) : null}
    </div>
  );
}
