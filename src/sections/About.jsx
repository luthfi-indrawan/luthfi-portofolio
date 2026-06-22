import React, { useState } from "react";
import { useTheme } from "../App.jsx";
import useScrollAnimation from "../hooks/useScrollAnimation.js";

const funFacts = [
  {
    icon: "🎮",
    label: "Favorite Game",
    value: "Mobile Legend",
    detail: "Immortal Rank, of course",
  },
  {
    icon: "☕",
    label: "Coffee Level",
    value: "Newbie ☕",
    detail: "Fuel for late night coding",
  },
  {
    icon: "🌙",
    label: "IDE Theme",
    value: "Dark Always",
    detail: "Light mode is a myth",
  },
  {
    icon: "🎶",
    label: "Coding Buddy",
    value: "Spotify",
    detail: "Enjoying a song",
  },
];

const timeline = [
  {
    year: "2023",
    title: "Started Coding",
    desc: "Fell in love with Golang and never looked back",
  },
  {
    year: "2024",
    title: "First Intern",
    desc: "Working as an intern at a software development company",
  },
  {
    year: "2025",
    title: "First Real Project",
    desc: "I put together a team to develop a real-world app",
  },
  {
    year: "2026",
    title: "Building SungClip",
    desc: "Creating video tools with Remotion",
  },
];

export default function About() {
  const { darkMode } = useTheme();
  const [sectionRef, isVisible] = useScrollAnimation(0.15);
  const [flippedCard, setFlippedCard] = useState(null);

  return (
    <section
      id="about"
      ref={sectionRef}
      className={`relative py-24 md:py-32 px-6 ${darkMode ? "bg-dark-bg" : "bg-light-bg"}`}
    >
      <div className="max-w-[1200px] mx-auto">
        <div
          className="mb-16"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <span
            className={`font-pixel text-xs tracking-widest mb-4 block ${darkMode ? "text-dark-accent" : "text-light-accent"}`}
          >
            ◢ ABOUT ME ◣
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-6">
            The Story So Far
          </h2>
        </div>

        <div className="grid lg:grid-cols-5 gap-12 lg:gap-16">
          <div
            className="lg:col-span-3"
            style={{
              opacity: isVisible ? 1 : 0,
              transform: isVisible ? "translateY(0)" : "translateY(30px)",
              transition: "all 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.1s",
            }}
          >
            <div
              className={`font-body text-base md:text-lg leading-relaxed space-y-4 max-w-prose ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
            >
              <p>
                Hey, I am{" "}
                <strong
                  className={darkMode ? "text-dark-text" : "text-light-text"}
                >
                  Luthfi
                </strong>{" "}
                — a developer who believes code should feel as good as it looks.
                I started my journey building simple websites and quickly fell
                down the rabbit hole of modern web development.
              </p>
              <p>
                These days, I am obsessed with creating tools that bridge
                creativity and technology. My latest project,{" "}
                <span
                  className={`font-medium ${darkMode ? "text-dark-accent" : "text-light-accent"}`}
                >
                  SungClip
                </span>
                , is a Remotion-powered video editor designed to help creators
                make stunning short clips with pixel-perfect subtitles.
              </p>
              <p>
                When I’m not writing code, I’m usually exploring the world of
                sports, playing basketball, or trying to score points in a
                badminton match. I believe that great software is built with
                empathy, curiosity, and a touch of imagination.
              </p>
            </div>

            <div className="mt-12">
              <h3
                className={`font-display font-bold text-xl mb-6 ${darkMode ? "text-dark-text" : "text-light-text"}`}
              >
                Journey
              </h3>
              <div className="relative">
                <div
                  className={`absolute left-4 md:left-0 md:top-1/2 md:-translate-y-1/2 md:w-full md:h-0.5 h-full w-0.5 ${
                    darkMode ? "bg-dark-border" : "bg-light-border"
                  }`}
                />

                <div className="grid md:grid-cols-4 gap-8 md:gap-4">
                  {timeline.map((item, i) => (
                    <div
                      key={i}
                      className="relative pl-10 md:pl-0 md:text-center"
                      style={{
                        opacity: isVisible ? 1 : 0,
                        transform: isVisible
                          ? "translateY(0)"
                          : "translateY(20px)",
                        transition: `all 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${0.3 + i * 0.1}s`,
                      }}
                    >
                      <div
                        className={`absolute left-2.5 md:left-1/2 md:-translate-x-1/2 md:-top-3 w-3 h-3 rounded-full border-2 ${
                          darkMode
                            ? "bg-dark-bg border-dark-accent"
                            : "bg-light-bg border-light-accent"
                        }`}
                      />

                      <span
                        className={`font-pixel text-[10px] ${darkMode ? "text-dark-accent" : "text-light-accent"}`}
                      >
                        {item.year}
                      </span>
                      <h4
                        className={`font-display font-medium text-sm mt-1 ${darkMode ? "text-dark-text" : "text-light-text"}`}
                      >
                        {item.title}
                      </h4>
                      <p
                        className={`text-xs mt-1 ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
                      >
                        {item.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3
              className={`font-display font-bold text-xl mb-6 ${darkMode ? "text-dark-text" : "text-light-text"}`}
            >
              Fun Facts
            </h3>
            <div className="grid grid-cols-2 gap-4">
              {funFacts.map((fact, i) => (
                <div
                  key={i}
                  className={`relative group cursor-pointer ${
                    flippedCard === i ? "z-10" : ""
                  }`}
                  onClick={() => setFlippedCard(flippedCard === i ? null : i)}
                  style={{
                    opacity: isVisible ? 1 : 0,
                    transform: isVisible ? "translateY(0)" : "translateY(20px)",
                    transition: `all 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${0.4 + i * 0.1}s`,
                  }}
                >
                  <div
                    className={`p-4 rounded-lg border transition-all duration-300 ${
                      darkMode
                        ? "bg-dark-card border-dark-border hover:border-dark-accent"
                        : "bg-light-card border-light-border hover:border-light-accent"
                    }`}
                  >
                    <div className="text-2xl mb-2">{fact.icon}</div>
                    <div
                      className={`font-pixel text-[9px] mb-1 ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
                    >
                      {fact.label}
                    </div>
                    <div
                      className={`font-display font-medium text-sm ${darkMode ? "text-dark-text" : "text-light-text"}`}
                    >
                      {fact.value}
                    </div>

                    <div
                      className={`mt-2 text-xs overflow-hidden transition-all duration-300 ${
                        flippedCard === i
                          ? "max-h-20 opacity-100"
                          : "max-h-0 opacity-0"
                      } ${darkMode ? "text-dark-accent" : "text-light-accent"}`}
                    >
                      {fact.detail}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
