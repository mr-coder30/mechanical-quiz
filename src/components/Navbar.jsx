import { useNavigate } from "react-router-dom";

export default function Navbar() {
  const navigate = useNavigate();

  return (
    <div className="w-full flex justify-between items-center px-6 py-4 bg-gray-800 text-white shadow-lg">
      <h1
        className="text-xl font-bold cursor-pointer text-yellow-400"
        onClick={() => navigate("/")}
      >
        ⚙️ Mech Quiz
      </h1>
      <button
        onClick={() => navigate(-1)}
        className="px-4 py-2 bg-blue-600 hover:bg-blue-500 rounded-lg text-sm"
      >
        ⬅ Back
      </button>
    </div>
  );
}
