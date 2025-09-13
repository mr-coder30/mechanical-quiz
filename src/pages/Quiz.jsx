import { useParams } from "react-router-dom";
import { ROUNDS } from "../data/rounds";
import Navbar from "../components/Navbar";
import QuestionCard from "../components/QuestionCard";

export default function Quiz() {
  const { roundId, questionId } = useParams();
  const round = ROUNDS.find((r) => r.id === Number(roundId));
  const question = round.questions.find((q) => q.id === Number(questionId));

  return (
    <div className="min-h-screen bg-gray-900 text-white">
      <Navbar />
      <div className="flex flex-col items-center py-12">
        <h2 className="text-2xl font-bold mb-4 text-yellow-400">
          {round.title} - Question {question.id}
        </h2>
        <QuestionCard question={question} />
      </div>
    </div>
  );
}
