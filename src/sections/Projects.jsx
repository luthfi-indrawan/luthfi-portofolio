import React, { useState, useMemo } from "react";
import { useTheme } from "../App.jsx";
import useScrollAnimation from "../hooks/useScrollAnimation.js";
import { projects, categories } from "../data/projects.js";

function ProjectModal({ project, onClose }) {
  const { darkMode } = useTheme();

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        className={`absolute inset-0 ${darkMode ? "bg-dark-bg/80" : "bg-light-bg/80"} backdrop-blur-sm`}
      />
      <div
        className={`relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-lg border ${darkMode ? "bg-dark-card border-dark-border" : "bg-light-card border-light-border"}`}
        style={{ boxShadow: "0 24px 48px rgba(0,0,0,0.3)" }}
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className={`absolute top-4 right-4 z-10 p-2 rounded transition-all duration-200 hover:rotate-90 ${darkMode ? "text-dark-muted hover:text-dark-accent3" : "text-light-muted hover:text-light-accent"}`}
          aria-label="Close modal"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>

        <div className="aspect-video overflow-hidden rounded-t-lg">
          <img
            src={project.images[0]}
            alt={project.name}
            className="w-full h-full object-cover"
          />
        </div>

        <div className="p-6 md:p-8">
          <h3
            className={`font-display font-bold text-2xl mb-2 ${darkMode ? "text-dark-text" : "text-light-text"}`}
          >
            {project.name}
          </h3>
          <p
            className={`font-body mb-6 ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
          >
            {project.fullDescription}
          </p>

          <div className="mb-6">
            <span
              className={`font-pixel text-[10px] tracking-wider mb-3 block ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
            >
              TECH STACK
            </span>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className={`px-3 py-1 text-xs rounded-full border ${darkMode ? "bg-dark-tertiary/50 border-dark-border text-dark-muted" : "bg-light-tertiary/50 border-light-border text-light-muted"}`}
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="flex gap-4">
            {project.links.demo && (
              <a
                href={project.links.demo}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-6 py-2.5 rounded font-medium text-sm transition-all duration-150 ${darkMode ? "bg-dark-accent text-dark-bg hover:bg-cyan-300" : "bg-light-accent text-white hover:bg-orange-700"}`}
              >
                Live Demo
                <svg
                  className="w-4 h-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
                  />
                </svg>
              </a>
            )}
            {project.links.github && (
              <a
                href={project.links.github}
                target="_blank"
                rel="noopener noreferrer"
                className={`inline-flex items-center gap-2 px-6 py-2.5 rounded font-medium text-sm border-2 transition-all duration-150 ${darkMode ? "border-dark-accent text-dark-accent hover:bg-dark-accent/10" : "border-light-accent text-light-accent hover:bg-light-accent/10"}`}
              >
                GitHub
                <svg
                  className="w-4 h-4"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
                </svg>
              </a>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  const { darkMode } = useTheme();
  const [sectionRef, isVisible] = useScrollAnimation(0.1);
  const [activeFilter, setActiveFilter] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedProject, setSelectedProject] = useState(null);
  const [visibleCount, setVisibleCount] = useState(6);

  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesFilter =
        activeFilter === "All" || project.category.includes(activeFilter);
      const matchesSearch =
        searchQuery === "" ||
        project.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        project.techStack.some((t) =>
          t.toLowerCase().includes(searchQuery.toLowerCase()),
        );
      return matchesFilter && matchesSearch;
    });
  }, [activeFilter, searchQuery]);

  const displayedProjects = filteredProjects.slice(0, visibleCount);

  return (
    <section
      id="projects"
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
            ◢ PROJECTS ◣
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl mb-4">
            Featured Work
          </h2>
          <p
            className={`font-body max-w-xl ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
          >
            A collection of projects I have built, from production tools to
            creative experiments.
          </p>
        </div>

        <div
          className="flex flex-col sm:flex-row gap-4 mb-10"
          style={{
            opacity: isVisible ? 1 : 0,
            transform: isVisible ? "translateY(0)" : "translateY(30px)",
            transition: "all 0.6s cubic-bezier(0.22, 1, 0.36, 1) 0.1s",
          }}
        >
          <div className="flex flex-wrap gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-4 py-2 text-xs font-medium rounded-full border transition-all duration-200 ${activeFilter === cat ? (darkMode ? "bg-dark-accent text-dark-bg border-dark-accent" : "bg-light-accent text-white border-light-accent") : darkMode ? "bg-dark-card border-dark-border text-dark-muted hover:border-dark-accent hover:text-dark-accent" : "bg-light-card border-light-border text-light-muted hover:border-light-accent hover:text-light-accent"}`}
              >
                {cat}
              </button>
            ))}
          </div>

          <div className="relative sm:ml-auto">
            <svg
              className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
              />
            </svg>
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className={`w-full sm:w-64 pl-10 pr-4 py-2 rounded-lg border-2 text-sm outline-none transition-all duration-200 ${darkMode ? "bg-dark-card border-dark-border text-dark-text placeholder-dark-muted focus:border-dark-accent" : "bg-light-card border-light-border text-light-text placeholder-light-muted focus:border-light-accent"}`}
            />
          </div>
        </div>

        {displayedProjects.length > 0 ? (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedProjects.map((project, i) => (
              <div
                key={project.id}
                className={`group relative rounded-lg border overflow-hidden cursor-pointer transition-all duration-300 ${darkMode ? "bg-dark-card border-dark-border hover:border-dark-accent" : "bg-light-card border-light-border hover:border-light-accent"}`}
                style={{
                  opacity: isVisible ? 1 : 0,
                  transform: isVisible ? "translateY(0)" : "translateY(30px)",
                  transition: `all 0.6s cubic-bezier(0.22, 1, 0.36, 1) ${0.2 + i * 0.1}s`,
                }}
                onClick={() => setSelectedProject(project)}
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.thumbnail}
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div
                    className={`absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ${darkMode ? "bg-dark-accent/10" : "bg-light-accent/10"}`}
                  />
                </div>

                <div className="p-5">
                  <h3
                    className={`font-display font-bold text-lg mb-2 ${darkMode ? "text-dark-text" : "text-light-text"}`}
                  >
                    {project.name}
                  </h3>
                  <p
                    className={`font-body text-sm mb-4 line-clamp-2 ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
                  >
                    {project.description}
                  </p>

                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className={`px-2.5 py-0.5 text-[10px] rounded-full border ${darkMode ? "bg-dark-tertiary/50 border-dark-border text-dark-muted" : "bg-light-tertiary/50 border-light-border text-light-muted"}`}
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span
                        className={`text-[10px] self-center ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
                      >
                        +{project.techStack.length - 3}
                      </span>
                    )}
                  </div>

                  <span
                    className={`inline-flex items-center gap-1 text-sm font-medium transition-all duration-200 group-hover:gap-2 ${darkMode ? "text-dark-accent" : "text-light-accent"}`}
                  >
                    View Project
                    <svg
                      className="w-4 h-4"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M17 8l4 4m0 0l-4 4m4-4H3"
                      />
                    </svg>
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="font-pixel text-4xl mb-4">¯\_(ツ)_/¯</div>
            <p
              className={`font-body ${darkMode ? "text-dark-muted" : "text-light-muted"}`}
            >
              No projects found matching your criteria.
            </p>
          </div>
        )}

        {filteredProjects.length > visibleCount && (
          <div className="text-center mt-10">
            <button
              onClick={() => setVisibleCount((prev) => prev + 3)}
              className={`px-8 py-3 font-pixel text-xs rounded border-2 transition-all duration-200 hover:-translate-y-0.5 ${darkMode ? "border-dark-accent text-dark-accent hover:bg-dark-accent/10" : "border-light-accent text-light-accent hover:bg-light-accent/10"}`}
            >
              LOAD MORE
            </button>
          </div>
        )}
      </div>

      {selectedProject && (
        <ProjectModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
}
