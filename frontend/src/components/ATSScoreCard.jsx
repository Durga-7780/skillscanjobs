import MetricCard from "./MetricCard";

export default function ATSScoreCard({ score }) {
  return <MetricCard label="ATS Score" value={score} accent="from-coral to-amber-300" />;
}

