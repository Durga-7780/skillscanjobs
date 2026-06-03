import { useNavigate } from "react-router-dom";

import JDInputBox from "../components/JDInputBox";
import LoadingSkeleton from "../components/LoadingSkeleton";
import ResumeUploadCard from "../components/ResumeUploadCard";
import { useResumeWorkbench } from "../hooks/useResumeWorkbench.jsx";

export default function UploadPage() {
  const navigate = useNavigate();
  const { state, loading, bootstrapping, error, updateField, handleUpload, runAnalysis } = useResumeWorkbench();

  const handleAnalyze = async () => {
    const result = await runAnalysis();
    if (result) {
      navigate("/dashboard");
    }
  };

  return (
    <section className="grid gap-6">
      <ResumeUploadCard
        loading={loading}
        onUpload={handleUpload}
        fileName={state.uploadedFileName}
        message={state.uploadMessage}
      />

      {bootstrapping ? <LoadingSkeleton /> : null}

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="glass-panel rounded-[32px] p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <p className="section-title">Resume Text</p>
            <span className="text-xs uppercase tracking-[0.3em] text-slate-500">Editable</span>
          </div>
          <textarea
            value={state.resumeText}
            onChange={(event) => updateField("resumeText", event.target.value)}
            className="mt-5 min-h-[300px] w-full rounded-3xl border border-slate-800 bg-slate-950/70 p-5 text-sm text-slate-100 outline-none transition focus:border-teal-300/40"
            placeholder="Paste or upload resume text here..."
          />
        </div>

        <JDInputBox value={state.jdText} onChange={(value) => updateField("jdText", value)} />
      </div>

      {error ? <div className="rounded-3xl border border-coral/40 bg-coral/10 px-5 py-4 text-sm text-rose-100">{error}</div> : null}

      <div className="glass-panel rounded-[32px] p-6 shadow-soft">
        <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="section-title">Ready for analysis</p>
            <p className="mt-2 text-sm text-slate-400">
              Run parsing, ATS scoring, role prediction, and company fit in one request flow.
            </p>
          </div>
          <button
            type="button"
            onClick={handleAnalyze}
            disabled={loading || !state.resumeText.trim()}
            className="rounded-full border border-teal-300/40 bg-teal-300/10 px-6 py-3 font-semibold text-teal-200 transition hover:bg-teal-300/20 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {loading ? "Analyzing..." : "Analyze Resume"}
          </button>
        </div>
      </div>
    </section>
  );
}
