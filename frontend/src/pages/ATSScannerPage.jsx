import { useNavigate } from "react-router-dom";

import InsightList from "../components/InsightList";
import JDInputBox from "../components/JDInputBox";
import MatchScoreCircle from "../components/MatchScoreCircle";
import ResumeUploadCard from "../components/ResumeUploadCard";
import { useResumeWorkbench } from "../hooks/useResumeWorkbench.jsx";

export default function ATSScannerPage() {
  const navigate = useNavigate();
  const { state, loading, error, updateField, handleUpload, runAtsScan } = useResumeWorkbench();

  const handleScan = async () => {
    const result = await runAtsScan();
    if (result) {
      navigate("/dashboard");
    }
  };

  const atsScore = state.atsSnapshot?.ats_score || 0;

  return (
    <section className="grid gap-6">
      <ResumeUploadCard
        loading={loading}
        onUpload={handleUpload}
        fileName={state.uploadedFileName}
        message={state.uploadMessage}
      />

      <div className="grid gap-6 xl:grid-cols-[0.8fr_1.2fr]">
        <div className="glass-panel rounded-[32px] p-6 shadow-soft">
          <div className="flex items-center justify-between">
            <p className="section-title">Resume Text</p>
            <span className="text-xs uppercase tracking-[0.3em] text-slate-500">ATS Input</span>
          </div>
          <textarea
            value={state.resumeText}
            onChange={(event) => updateField("resumeText", event.target.value)}
            className="mt-5 min-h-[320px] w-full rounded-3xl border border-slate-800 bg-slate-950/70 p-5 text-sm text-slate-100 outline-none transition focus:border-teal-300/40"
            placeholder="Paste resume text or upload a resume to scan ATS readiness..."
          />
        </div>

        <div className="grid gap-6">
          <JDInputBox value={state.jdText} onChange={(value) => updateField("jdText", value)} />
          <div className="glass-panel rounded-[32px] p-6 shadow-soft">
            <p className="section-title">ATS Scanner</p>
            <p className="mt-3 text-sm leading-7 text-slate-300">
              Run a focused ATS check for section structure, action verbs, quantified impact, and JD keyword coverage.
            </p>
            <div className="mt-6 flex flex-wrap gap-4">
              <button
                type="button"
                onClick={handleScan}
                disabled={loading || !state.resumeText.trim()}
                className="rounded-full border border-teal-300/40 bg-teal-300/10 px-6 py-3 font-semibold text-teal-200 transition hover:bg-teal-300/20 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading ? "Scanning..." : "Run ATS Scan"}
              </button>
              <button
                type="button"
                onClick={() => navigate("/results")}
                className="rounded-full border border-slate-700 bg-slate-900/60 px-6 py-3 font-semibold text-slate-200 transition hover:bg-slate-800"
              >
                View Results
              </button>
            </div>
          </div>
        </div>
      </div>

      {error ? <div className="rounded-3xl border border-coral/40 bg-coral/10 px-5 py-4 text-sm text-rose-100">{error}</div> : null}

      <div className="grid gap-6 xl:grid-cols-[0.65fr_1.35fr]">
        <MatchScoreCircle score={atsScore} />
        <div className="grid gap-6 md:grid-cols-3">
          <InsightList title="ATS Issues" items={state.atsSnapshot?.issues} />
          <InsightList title="Improvements" items={state.atsSnapshot?.improvements} />
          <InsightList title="Keyword Suggestions" items={state.atsSnapshot?.keyword_suggestions} />
        </div>
      </div>
    </section>
  );
}
