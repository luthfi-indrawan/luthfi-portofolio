import React, { useState, useEffect, createContext, useContext } from "react";
import Navbar from "./components/Navbar.jsx";
import PixelParticles from "./components/PixelParticles.jsx";
import CustomCursor from "./components/CustomCursor.jsx";
import Hero from "./sections/Hero.jsx";
import About from "./sections/About.jsx";
import Projects from "./sections/Projects.jsx";
import Skills from "./sections/Skills.jsx";
import Contact from "./sections/Contact.jsx";
import Footer from "./sections/Footer.jsx";
import KonamiEasterEgg from "./components/KonamiEasterEgg.jsx";

export const ThemeContext = createContext();

export const useTheme = () => useContext(ThemeContext);

export default function App() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved) return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });

  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
      localStorage.setItem("theme", "dark");
    } else {
      document.documentElement.classList.remove("dark");
      localStorage.setItem("theme", "light");
    }
  }, [darkMode]);

  const toggleTheme = () => setDarkMode((prev) => !prev);

  return (
    <ThemeContext.Provider value={{ darkMode, toggleTheme }}>
      <div
        className={`min-h-screen transition-colors duration-400 ${darkMode ? "bg-dark-bg text-dark-text" : "bg-light-bg text-light-text"}`}
      >
        <PixelParticles />
        <CustomCursor />
        <KonamiEasterEgg />
        <Navbar />
        <main>
          <Hero />
          <About />
          <Projects />
          <Skills />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeContext.Provider>
  );
}
