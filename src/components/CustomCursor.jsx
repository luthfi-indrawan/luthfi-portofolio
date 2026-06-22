import React, { useEffect, useRef, useState } from "react";
import { useTheme } from "../App.jsx";

export default function CustomCursor() {
  const { darkMode } = useTheme();
  const cursorRef = useRef({ x: 0, y: 0 });
  const displayRef = useRef({ x: 0, y: 0 });
  const [isHovering, setIsHovering] = useState(false);
  const [isDesktop, setIsDesktop] = useState(false);
  const dotRef = useRef(null);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener("resize", checkDesktop);

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReduced || !isDesktop) return;

    const handleMouseMove = (e) => {
      cursorRef.current = { x: e.clientX, y: e.clientY };
    };

    const handleMouseOver = (e) => {
      const target = e.target;
      if (
        target.closest(
          'a, button, [role="button"], input, textarea, select, label[for]',
        )
      ) {
        setIsHovering(true);
      }
    };

    const handleMouseOut = (e) => {
      const target = e.target;
      if (
        target.closest(
          'a, button, [role="button"], input, textarea, select, label[for]',
        )
      ) {
        setIsHovering(false);
      }
    };

    window.addEventListener("mousemove", handleMouseMove);
    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);

    let animId;
    const animate = () => {
      displayRef.current.x +=
        (cursorRef.current.x - displayRef.current.x) * 0.15;
      displayRef.current.y +=
        (cursorRef.current.y - displayRef.current.y) * 0.15;

      if (dotRef.current) {
        dotRef.current.style.transform = `translate(${displayRef.current.x}px, ${displayRef.current.y}px)`;
      }
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      window.removeEventListener("resize", checkDesktop);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      cancelAnimationFrame(animId);
    };
  }, [isDesktop]);

  if (!isDesktop) return null;

  return (
    <div
      ref={dotRef}
      className="fixed top-0 left-0 pointer-events-none"
      style={{
        zIndex: 99999,
        width: isHovering ? 20 : 10,
        height: isHovering ? 20 : 10,
        marginLeft: isHovering ? -10 : -5,
        marginTop: isHovering ? -10 : -5,
        transition: "width 0.15s ease, height 0.15s ease, margin 0.15s ease",
      }}
    >
      <div
        className="w-full h-full"
        style={{
          backgroundColor: darkMode ? "#22d3ee" : "#c2410c",
          opacity: 0.9,
          mixBlendMode: "difference",
          transition: "background-color 0.3s ease",
        }}
      />
    </div>
  );
}
