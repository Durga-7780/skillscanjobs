import CompanySuggestionCards from "../components/CompanySuggestionCards";
import InsightList from "../components/InsightList";
import LoadingSkeleton from "../components/LoadingSkeleton";
import RolePredictionCards from "../components/RolePredictionCards";
import { useResumeWorkbench } from "../hooks/useResumeWorkbench.jsx";

export default function ResultsPage() {
  const { state, bootstrapping } = useResumeWorkbench();
  const analysis = state.analysis;
  const recommendations = state.recommendations?.recommendations;

  if (bootstrapping && !analysis) {
    return <LoadingSkeleton />;
  }

  return (
    <section className="grid gap-6">
      <div className="grid gap-6 lg:grid-cols-2">
        <InsightList title="Matched Skills" items={analysis?.match_analysis?.matched_skills} />
        <InsightList title="Missing Skills" items={analysis?.match_analysis?.missing_skills} />
        <InsightList title="ATS Issues" items={analysis?.ats_analysis?.issues} />
        <InsightList title="Keyword Suggestions" items={analysis?.ats_analysis?.keyword_suggestions} />
        <InsightList title="Career Roadmap" items={analysis?.career_insights?.learning_roadmap} />
        <InsightList title="Trending Skills" items={analysis?.career_insights?.trending_skills} />
        <InsightList title="Recommended Roles Feed" items={recommendations?.latest_roles} />
        <InsightList title="Skill Gap Feed" items={recommendations?.latest_skill_gaps} />
      </div>

      <RolePredictionCards roles={analysis?.role_predictions?.recommended_roles || []} />
      <CompanySuggestionCards companies={analysis?.company_suggestions?.companies || []} />
    </section>
  );
}
