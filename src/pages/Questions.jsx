import { useNavigate, useParams } from "react-router-dom";
import { ROUNDS } from "../data/rounds";
import { useState } from "react";

export default function Questions() {
  const { roundId } = useParams();
  const navigate = useNavigate();
  const round = ROUNDS.find((r) => r.id === Number(roundId));

  const [completed, setCompleted] = useState([]);

  const handleQuestionClick = (qId) => {
    setCompleted((prev) => [...prev, qId]);
    navigate(`/rounds/${roundId}/${qId}`);
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white flex flex-col items-center py-12">
      <h2 className="text-3xl font-bold mb-6 text-yellow-400">{round.title}</h2>
      <div className="grid grid-cols-5 gap-4">
        {round.questions.map((q) => (
          <button
            key={q.id}
            onClick={() => handleQuestionClick(q.id)}
            className={`w-16 h-16 rounded-xl font-bold shadow-lg transition ${
              completed.includes(q.id)
                ? "bg-red-600 hover:bg-red-500"
                : "bg-green-600 hover:bg-green-500"
            }`}
          >
            {q.id}
          </button>
        ))}
      </div>
    </div>
  );
}
