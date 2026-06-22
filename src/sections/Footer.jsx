import React, { useEffect, useState } from "react";
import { useTheme } from "../App.jsx";

export default function Footer() {
  const { darkMode } = useTheme();
  const [showBackToTop, setShowBackToTop] = useState(false);
  const [clickCount, setClickCount] = useState(0);
  const [showSecret, setShowSecret] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setShowBackToTop(window.scrollY > 500);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSecretClick = () => {
    const newCount = clickCount + 1;
    setClickCount(newCount);
    if (newCount >= 5) {
      setShowSecret(true);
      setClickCount(0);
      setTimeout(() => setShowSecret(false), 3000);
    }
  };

  return (
    <>
      <footer
        className={`relative py-16 px-6 border-t ${darkMode ? "bg-dark-card border-dark-border" : "bg-light-card border-light-border"}`}
      >
        <div className="max-w-[1200px] mx-auto text-center">
          <p
            className={`font-body text-sm mb-4 ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
          >
            Handcrafted with{" "}
            <span className="inline-block animate-pulse">❤️</span> and{" "}
            <span className="inline-block">☕</span> by{" "}
            <span
              className={`font-medium ${darkMode ? "text-dark-text" : "text-light-text"}`}
            >
              Luthfi Indrawan
            </span>
          </p>

          <p
            className={`font-pixel text-[10px] ${darkMode ? "text-dark-subtle" : "text-light-subtle"}`}
          >
            © {new Date().getFullYear()} ALL RIGHTS RESERVED
          </p>

          <p
            className={`mt-4 text-xs ${darkMode ? "text-dark-subtle" : "text-light-subtle"}`}
          >
            <span className="opacity-50">
              Psst... try the Konami code ↑↑↓↓←→←→BA
            </span>
          </p>

          <button
            onClick={handleSecretClick}
            className="absolute bottom-4 right-4 w-6 h-6 opacity-0 hover:opacity-30 transition-opacity"
            aria-label="Secret"
          >
            <div
              className={`w-full h-full ${darkMode ? "bg-dark-accent" : "bg-light-accent"}`}
            />
          </button>
        </div>
      </footer>

      {showSecret && (
        <div className="fixed bottom-20 right-4 z-50">
          <div
            className={`p-4 rounded border-2 font-pixel text-xs ${darkMode ? "bg-dark-card border-dark-accent3 text-dark-accent3" : "bg-light-card border-light-accent text-light-accent"}`}
          >
            YOU FOUND ME! 🎮
          </div>
        </div>
      )}

      <button
        onClick={scrollToTop}
        className={`fixed bottom-6 right-6 z-40 p-3 rounded border-2 transition-all duration-300 ${showBackToTop ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"} ${darkMode ? "bg-dark-card border-dark-accent text-dark-accent hover:bg-dark-accent hover:text-dark-bg" : "bg-light-card border-light-accent text-light-accent hover:bg-light-accent hover:text-white"}`}
        aria-label="Back to top"
      >
        <svg
          className="w-5 h-5"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M5 10l7-7m0 0l7 7m-7-7v18"
          />
        </svg>
      </button>
    </>
  );
}
