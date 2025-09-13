import { useEffect, useState } from "react";

export default function Timer({ seconds, stop, onTimeUp }) {
  const [timeLeft, setTimeLeft] = useState(seconds);

  const radius = 40; // circle radius
  const circumference = 2 * Math.PI * radius;
  const progress = (timeLeft / seconds) * circumference;

  useEffect(() => {
    if (stop) return;
    if (timeLeft <= 0) {
      onTimeUp();
      return;
    }
    const timer = setTimeout(() => setTimeLeft(timeLeft - 1), 1000);
    return () => clearTimeout(timer);
  }, [timeLeft, stop, onTimeUp]);

  return (
    <div className="relative w-24 h-24 flex items-center justify-center">
      {/* Background Circle */}
      <svg className="w-24 h-24 transform -rotate-90">
        <circle
          cx="48"
          cy="48"
          r={radius}
          stroke="rgba(255,255,255,0.2)"
          strokeWidth="6"
          fill="none"
        />
        {/* Progress Circle */}
        <circle
          cx="48"
          cy="48"
          r={radius}
          stroke="url(#gradient)"
          strokeWidth="6"
          fill="none"
          strokeDasharray={circumference}
          strokeDashoffset={circumference - progress}
          strokeLinecap="round"
          className="transition-all duration-1000 ease-linear drop-shadow-[0_0_10px_rgba(255,0,0,0.8)]"
        />
        {/* Gradient for glowing effect */}
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f87171" />
            <stop offset="100%" stopColor="#dc2626" />
          </linearGradient>
        </defs>
      </svg>

      {/* Time Text */}
      <span className="absolute text-xl font-bold text-yellow-300 drop-shadow-lg">
        {timeLeft > 0 ? timeLeft : "0"}
      </span>
    </div>
  );
}
    