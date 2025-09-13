import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-blue-900 via-gray-900 to-black text-white">
      <h1 className="text-4xl font-bold mb-6 text-yellow-400">
        Mechanical Quiz Challenge
      </h1>
      <button
        onClick={() => navigate("/rounds")}
        className="px-8 py-3 bg-yellow-500 text-black font-bold text-lg rounded-2xl shadow-lg hover:bg-yellow-400 transition"
      >
        Start Quiz
      </button>
    </div>
  );
}
