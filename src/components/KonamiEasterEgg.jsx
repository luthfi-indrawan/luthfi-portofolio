import React, { useEffect, useState } from "react";
import { useTheme } from "../App.jsx";

const KONAMI_CODE = [
  "ArrowUp",
  "ArrowUp",
  "ArrowDown",
  "ArrowDown",
  "ArrowLeft",
  "ArrowRight",
  "ArrowLeft",
  "ArrowRight",
  "b",
  "a",
];

export default function KonamiEasterEgg() {
  const { darkMode } = useTheme();
  const [sequence, setSequence] = useState([]);
  const [showEasterEgg, setShowEasterEgg] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA")
        return;

      const newSequence = [...sequence, e.key];
      if (newSequence.length > KONAMI_CODE.length) {
        newSequence.shift();
      }
      setSequence(newSequence);

      if (newSequence.join(",") === KONAMI_CODE.join(",")) {
        setShowEasterEgg(true);
        setSequence([]);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [sequence]);

  if (!showEasterEgg) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      onClick={() => setShowEasterEgg(false)}
    >
      <div
        className={`absolute inset-0 ${darkMode ? "bg-dark-bg/90" : "bg-light-bg/90"} backdrop-blur-sm`}
      />
      <div
        className={`relative z-10 p-8 rounded-lg border-2 text-center max-w-md mx-4 ${
          darkMode
            ? "bg-dark-card border-dark-accent2 text-dark-accent2"
            : "bg-light-card border-light-accent3 text-light-accent3"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="font-pixel text-2xl mb-4">SECRET UNLOCKED!</div>
        <div
          className={`font-body text-lg mb-6 ${darkMode ? "text-dark-text" : "text-light-text"}`}
        >
          🎮 You found the Konami Code! 🎮
        </div>
        <div
          className={`font-pixel text-xs mb-6 ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
        >
          +30 XP AWARDED
        </div>
        <button
          onClick={() => setShowEasterEgg(false)}
          className={`px-6 py-2 font-pixel text-xs rounded ${
            darkMode
              ? "bg-dark-accent2 text-dark-bg hover:bg-green-400"
              : "bg-light-accent3 text-white hover:bg-green-700"
          }`}
        >
          COLLECT
        </button>
      </div>

      {Array.from({ length: 20 }).map((_, i) => (
        <div
          key={i}
          className={`fixed w-2 h-2 ${darkMode ? "bg-dark-accent" : "bg-light-accent"}`}
          style={{
            left: `${Math.random() * 100}%`,
            top: "-10px",
            animation: `fall ${2 + Math.random() * 2}s linear forwards`,
            animationDelay: `${Math.random() * 0.5}s`,
          }}
        />
      ))}

      <style>{`
        @keyframes fall {
          to { transform: translateY(100vh) rotate(360deg); }
        }
      `}</style>
    </div>
  );
}
