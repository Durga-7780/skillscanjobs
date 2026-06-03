import ActivityTimeline from "../components/ActivityTimeline";
import AnalyticsOverview from "../components/AnalyticsOverview";
import ATSScoreCard from "../components/ATSScoreCard";
import CompanySuggestionCards from "../components/CompanySuggestionCards";
import HistoryPanel from "../components/HistoryPanel";
import ImprovementsPanel from "../components/ImprovementsPanel";
import LoadingSkeleton from "../components/LoadingSkeleton";
import MatchScoreCircle from "../components/MatchScoreCircle";
import MetricCard from "../components/MetricCard";
import RolePredictionCards from "../components/RolePredictionCards";
import SkillsChart from "../components/SkillsChart";
import UploadedDocumentsPanel from "../components/UploadedDocumentsPanel";
import UploadInsights from "../components/UploadInsights";
import { useResumeWorkbench } from "../hooks/useResumeWorkbench.jsx";
import { downloadImprovedResumePdf } from "../utils/exportPdf";

export default function DashboardPage() {
  const { state, bootstrapping } = useResumeWorkbench();
  const analysis = state.analysis;

  if (bootstrapping && !analysis) {
    return <LoadingSkeleton />;
  }

  return (
    <section className="grid gap-6">
      <UploadInsights
        uploadedFileName={state.uploadedFileName}
        uploadedAt={state.uploadedAt}
        resumeText={state.resumeText}
        analysis={analysis}
        historyCount={state.history.length}
        uploadCount={state.uploadedDocuments.length}
      />

      <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-1">
          <MatchScoreCircle score={analysis?.match_analysis?.match_percentage || 0} />
          <ATSScoreCard score={analysis?.ats_analysis?.ats_score || state.atsSnapshot?.ats_score || 0} />
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          <MetricCard label="Keyword Match" value={analysis?.match_analysis?.keyword_match_score || 0} accent="from-coral to-amber-300" />
          <MetricCard label="Experience Fit" value={analysis?.match_analysis?.experience_match || 0} accent="from-sky-300 to-teal-300" />
          <MetricCard
            label="Role Confidence"
            value={analysis?.role_predictions?.recommended_roles?.[0]?.confidence || 0}
            accent="from-violet-300 to-fuchsia-300"
          />
          <div className="md:col-span-3">
            <SkillsChart
              matched={analysis?.match_analysis?.matched_skills || []}
              missing={analysis?.match_analysis?.missing_skills || []}
              keywords={analysis?.match_analysis?.keyword_match_score || 0}
            />
          </div>
        </div>
      </div>

      <AnalyticsOverview
        analysis={analysis || { ats_analysis: state.atsSnapshot || {} }}
        historyCount={state.history.length}
        uploadedCount={state.uploadedDocuments.length}
      />

      <ImprovementsPanel analysis={analysis} onDownload={() => downloadImprovedResumePdf(analysis)} />
      <RolePredictionCards roles={analysis?.role_predictions?.recommended_roles || []} />
      <CompanySuggestionCards companies={analysis?.company_suggestions?.companies || []} />
      <div className="grid gap-6 xl:grid-cols-2">
        <ActivityTimeline
          uploadedFileName={state.uploadedFileName}
          uploadedAt={state.uploadedAt}
          history={state.history}
          uploadedDocuments={state.uploadedDocuments}
        />
        <UploadedDocumentsPanel items={state.uploadedDocuments} />
      </div>

      <HistoryPanel items={state.history} />
    </section>
  );
}
