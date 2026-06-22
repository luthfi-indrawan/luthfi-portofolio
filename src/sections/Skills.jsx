import React, { useState } from "react";
import { useTheme } from "../App.jsx";
import useScrollAnimation from "../hooks/useScrollAnimation.js";
import { skillCategories, getStarRating } from "../data/skills.js";

export default function Skills() {
  const { darkMode } = useTheme();
  const [sectionRef, isVisible] = useScrollAnimation(0.1);
  const [hoveredSkill, setHoveredSkill] = useState(null);
  const [expandedCategories, setExpandedCategories] = useState(new Set([0]));

  const toggleCategory = (index) => {
    setExpandedCategories((prev) => {
      const next = new Set(prev);
      if (next.has(index)) {
        next.delete(index);
      } else {
        next.add(index);
      }
      return next;
    });
  };

  return (
    <section
      id="skills"
      ref={sectionRef}
      className={`relative py-24 md:py-32 px-6 ${darkMode ? "bg-dark-bg" : "bg-light-bg"}`}
    >
      <div className="max-w-[1200px] mx-auto">
        <div
          className="mb-12"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <span
            className={`font-pixel text-xs tracking-widest mb-4 block ${darkMode ? "text-dark-accent" : "text-light-accent"}`}
          >
            ◢ INVENTORY ◣
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
            Skills & Tools
          </h2>
          <p
            className={`font-body max-w-xl ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
          >
            My developer inventory — no progress bars, just honest assessments.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category, catIndex) => (
            <div
              key={category.name}
              className={`rounded-lg border overflow-hidden transition-all duration-300 ${darkMode ? "bg-dark-card border-dark-border" : "bg-light-card border-light-border"}`}
              style={{
                opacity: isVisible ? 1 : 0,
                transform: isVisible ? "translateY(0)" : "translateY(30px)",
                transition: `all 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${0.15 + catIndex * 0.1}s`,
              }}
            >
              <button
                onClick={() => toggleCategory(catIndex)}
                className="w-full flex items-center justify-between p-5"
              >
                <div className="flex items-center gap-3">
                  <span className="text-2xl">{category.icon}</span>
                  <span
                    className={`font-display font-bold ${darkMode ? "text-dark-text" : "text-light-text"}`}
                  >
                    {category.name}
                  </span>
                </div>
                <svg
                  className={`w-5 h-5 transition-transform duration-200 ${expandedCategories.has(catIndex) ? "rotate-180" : ""} ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M19 9l-7 7-7-7"
                  />
                </svg>
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${expandedCategories.has(catIndex) ? "max-h-[500px]" : "max-h-0"}`}
              >
                <div className="px-5 pb-5 space-y-3">
                  {category.skills.map((skill, skillIndex) => (
                    <div
                      key={skill.name}
                      className={`relative p-3 rounded border transition-all duration-200 ${darkMode ? "border-dark-border hover:border-dark-accent" : "border-light-border hover:border-light-accent"}`}
                      onMouseEnter={() =>
                        setHoveredSkill(`${catIndex}-${skillIndex}`)
                      }
                      onMouseLeave={() => setHoveredSkill(null)}
                    >
                      <div className="flex items-center justify-between">
                        <span
                          className={`font-display font-medium text-sm ${darkMode ? "text-dark-text" : "text-light-text"}`}
                        >
                          {skill.name}
                        </span>
                        <span
                          className={`font-pixel text-[10px] ${darkMode ? "text-dark-accent2" : "text-light-accent3"}`}
                        >
                          {getStarRating(skill.level)}
                        </span>
                      </div>

                      <div
                        className={`overflow-hidden transition-all duration-200 ${hoveredSkill === `${catIndex}-${skillIndex}` ? "max-h-20 opacity-100 mt-2" : "max-h-0 opacity-0"}`}
                      >
                        <p
                          className={`text-xs ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
                        >
                          {skill.description}
                        </p>
                        <span
                          className={`font-pixel text-[9px] mt-1 block ${darkMode ? "text-dark-accent" : "text-light-accent"}`}
                        >
                          {skill.years}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
