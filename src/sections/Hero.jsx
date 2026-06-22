import React, { useEffect, useState } from "react";
import { useTheme } from "../App.jsx";

export default function Hero() {
  const { darkMode } = useTheme();
  const [nameRevealed, setNameRevealed] = useState(false);
  const name = "Luthfi Indrawan";

  useEffect(() => {
    const timer = setTimeout(() => setNameRevealed(true), 300);
    return () => clearTimeout(timer);
  }, []);

  const handleScrollDown = () => {
    const about = document.getElementById("about");
    if (about) {
      about.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center px-6 overflow-hidden"
      style={{ minHeight: "600px" }}
    >
      <div
        className={`absolute inset-0 pointer-events-none ${
          darkMode
            ? "bg-[radial-gradient(ellipse_at_center,_rgba(30,41,59,0.4)_0%,_transparent_70%)]"
            : "bg-[radial-gradient(ellipse_at_center,_rgba(245,239,230,0.6)_0%,_transparent_70%)]"
        }`}
      />

      <div className="relative z-10 text-center max-w-4xl mx-auto">
        <div
          className={`font-pixel text-xs mb-6 tracking-widest ${
            darkMode ? "text-dark-accent" : "text-light-accent"
          }`}
        >
          <span className="inline-block animate-pulse">◢</span> FULL STACK
          DEVELOPER <span className="inline-block animate-pulse">◣</span>
        </div>

        <h1 className="font-display font-bold text-4xl sm:text-5xl md:text-6xl lg:text-7xl mb-6 tracking-tight">
          {name.split("").map((char, i) => (
            <span
              key={i}
              className="inline-block transition-all duration-300"
              style={{
                opacity: nameRevealed ? 1 : 0,
                transform: nameRevealed
                  ? "translateY(0) scale(1)"
                  : "translateY(20px) scale(0.9)",
                transitionDelay: `${i * 30}ms`,
                transitionTimingFunction: "cubic-bezier(0.34, 1.56, 0.64, 1)",
              }}
            >
              {char === " " ? " " : char}
            </span>
          ))}
        </h1>

        <p
          className={`font-body text-lg sm:text-xl md:text-2xl mb-10 max-w-2xl mx-auto leading-relaxed ${
            darkMode ? "text-dark-muted" : "text-light-muted"
          }`}
          style={{
            opacity: nameRevealed ? 1 : 0,
            transform: nameRevealed ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.8s",
          }}
        >
          Building digital experiences,{" "}
          <span
            className={`${darkMode ? "text-dark-accent" : "text-light-accent"}`}
          >
            one pixel
          </span>{" "}
          at a time.
        </p>

        <div
          className="flex flex-col sm:flex-row gap-4 justify-center items-center"
          style={{
            opacity: nameRevealed ? 1 : 0,
            transform: nameRevealed ? "translateY(0)" : "translateY(20px)",
            transition: "all 0.6s cubic-bezier(0.22, 1, 0.36, 1) 1s",
          }}
        >
          <a
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("projects")
                .scrollIntoView({ behavior: "smooth" });
            }}
            className={`px-8 py-3 font-medium text-sm uppercase tracking-wider rounded transition-all duration-150 ${
              darkMode
                ? "bg-dark-accent text-dark-bg hover:bg-cyan-300"
                : "bg-light-accent text-white hover:bg-orange-700"
            }`}
            style={{
              boxShadow: darkMode ? "0 4px 0 #0891b2" : "0 4px 0 #9a3412",
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-2px)";
              e.currentTarget.style.boxShadow = darkMode
                ? "0 6px 0 #0891b2"
                : "0 6px 0 #9a3412";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = darkMode
                ? "0 4px 0 #0891b2"
                : "0 4px 0 #9a3412";
            }}
          >
            View Projects
          </a>
          <a
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              document
                .getElementById("contact")
                .scrollIntoView({ behavior: "smooth" });
            }}
            className={`px-8 py-3 font-medium text-sm uppercase tracking-wider rounded border-2 transition-all duration-150 ${
              darkMode
                ? "border-dark-accent text-dark-accent hover:bg-dark-accent/10"
                : "border-light-accent text-light-accent hover:bg-light-accent/10"
            }`}
          >
            Get in Touch
          </a>
        </div>
      </div>

      <button
        onClick={handleScrollDown}
        className={`absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 group transition-opacity duration-500 ${
          nameRevealed ? "opacity-100" : "opacity-0"
        }`}
        aria-label="Scroll down"
      >
        <span
          className={`font-pixel text-[10px] ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
        >
          SCROLL
        </span>
        <svg
          className={`w-5 h-5 animate-bounce ${darkMode ? "text-dark-accent" : "text-light-accent"}`}
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth={2}
            d="M19 14l-7 7m0 0l-7-7m7 7V3"
          />
        </svg>
      </button>
    </section>
  );
}
