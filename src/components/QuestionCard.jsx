import { useState } from "react";
import Timer from "./Timer";

const TIME_LIMIT = 3;

export default function QuestionCard({ question, onBack, onComplete }) {
  const [showAnswer, setShowAnswer] = useState(false);
  const [timeUp, setTimeUp] = useState(false);

  const handleReveal = () => {
    setShowAnswer(true);
    if (onComplete) onComplete(question.id); // mark completed in parent
  };

  return (
    <div className="bg-gray-800 p-10 rounded-2xl shadow-lg w-full max-w-4xl relative text-white">
      {/* Timer top-right */}
      <div className="absolute top-4 right-4">
        {!timeUp && (
          <Timer
            seconds={TIME_LIMIT}
            stop={showAnswer}
            onTimeUp={() => {
              setTimeUp(true);
              if (onComplete) onComplete(question.id); // mark completed when timer finishes
            }}
          />
        )}
      </div>

      {/* Question */}
      <p className="text-2xl md:text-3xl font-semibold mb-6 leading-relaxed text-yellow-100 text-center">
        {question.text}
      </p>

      {/* Image if exists */}
      {question.image && (
        <div className="flex justify-center mb-6">
          <img
            src={question.image}
            alt="Question"
            className="max-h-64 rounded-lg shadow-md"
          />
        </div>
      )}

      {/* Popup modal */}
      {timeUp && (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50">
          <div className="bg-gray-800 text-white p-8 rounded-2xl shadow-2xl w-[500px] relative animate-fadeIn">
            <h2 className="text-lg font-semibold mb-4 border-b pb-2">{question.text}</h2>
            <h3 className="text-2xl font-bold text-red-500 mb-6">⏰ Time Finished!</h3>

            {!showAnswer ? (
              <div className="flex justify-around">
                <button
                  onClick={handleReveal} // show answer & mark completed
                  className="px-5 py-2 bg-green-600 rounded-lg hover:bg-green-500"
                >
                  Reveal Answer
                </button>
                <button
                  onClick={() => {
                      setTimeUp(false);
                      onBack(); // back to question numbers
                    }} // back to question numbers
                  className="px-5 py-2 bg-gray-600 rounded-lg hover:bg-gray-500"
                >
                  Back
                </button>
              </div>
            ) : (
              <>
                <p className="mt-4 text-xl text-green-400 font-bold">{question.answer}</p>
                <div className="mt-6">
                  <button
                    onClick={() => {
                      setTimeUp(false);
                      onBack(); // back to question numbers
                    }} // back to question numbers
                    className="px-6 py-2 bg-gray-700 rounded-lg hover:bg-gray-600"
                  >
                    Back to Questions
                  </button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {/* Normal Reveal Answer button */}
      <div className="text-center">
        <button
          onClick={handleReveal}
          className="mt-8 px-10 py-3 bg-yellow-500 text-black font-semibold text-xl rounded-lg shadow-md hover:bg-yellow-400"
        >
          Reveal Answer
        </button>

        {showAnswer && !timeUp && (
          <p className="mt-6 text-2xl text-green-400 font-bold">{question.answer}</p>
        )}
      </div>
    </div>
  );
}

