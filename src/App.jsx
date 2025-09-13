import { Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import Rounds from "./pages/Rounds";
import Questions from "./pages/Questions";
import Quiz from "./pages/Quiz";

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/rounds" element={<Rounds />} />
      <Route path="/rounds/:roundId" element={<Questions />} />
      <Route path="/rounds/:roundId/:questionId" element={<Quiz />} />
    </Routes>
  );
}
