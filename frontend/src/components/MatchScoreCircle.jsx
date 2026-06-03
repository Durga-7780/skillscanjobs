import CircularScore from "./CircularScore";
import { scoreColor } from "../utils/scoreColor";

export default function MatchScoreCircle({ score }) {
  return <CircularScore label="Resume vs JD Match" score={score} color={scoreColor(score || 0)} />;
}

