import { useState } from "react";
import { useParams } from "react-router-dom";
import { ROUNDS } from "../data/rounds";
import QuestionCard from "../components/QuestionCard";

export default function Round() {
  const { roundId } = useParams();
  const round = ROUNDS.find((r) => r.id === Number(roundId));
  const [selectedQ, setSelectedQ] = useState(null);
  const [completed, setCompleted] = useState([]); // in-memory completed questions

  if (!round) return <div className="text-white p-6">Round not found</div>;

  // callback from QuestionCard to mark question completed
  const handleComplete = (qid) => {
    if (!completed.includes(qid)) {
      setCompleted([...completed, qid]);
    }
  };

  return (
    <div className="p-6 text-center">
      <h2 className="text-3xl font-bold mb-6">{round.title}</h2>

      {!selectedQ ? (
        <div className="grid grid-cols-5 gap-4">
          {round.questions.map((q) => (
            <button
              key={q.id}
              onClick={() => setSelectedQ(q)}
              className={`p-4 rounded-lg text-lg font-bold transition-colors ${
                completed.includes(q.id)
                  ? "bg-red-600 text-white" // completed question - RED
                  : "bg-green-600 hover:bg-green-500 text-white" // not completed - GREEN
              }`}
            >
              Q{q.id}
            </button>
          ))}
        </div>
      ) : (
        <QuestionCard
          question={selectedQ}
          onBack={() => setSelectedQ(null)} // go back to question numbers
          onComplete={handleComplete} // mark completed
        />
      )}
    </div>
  );
}