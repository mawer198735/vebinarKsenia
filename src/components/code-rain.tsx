import { useEffect, useMemo, useRef, useState } from "react";

const SNIPPETS = [
  "const",
  "import",
  "useState",
  "async",
  "await",
  "return",
  "</div>",
  "function()",
  "claude",
  "skills",
  "context",
  "=>",
  "{ ... }",
  "npm i",
  "git push",
  "0xFF",
  "true",
  "null",
  "Promise",
  "vibe",
  "AI",
  "// ok",
  "$ run",
];

const GLYPHS = ["{", "}", "<", ">", "/", "=", ";", "*", "+", "[", "]", "·", "▲"];

function randomLine(i: number) {
  if (i % 5 === 0) return SNIPPETS[Math.floor(Math.random() * SNIPPETS.length)];
  return GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
}

/**
 * Animated code-rain backdrop with subtle scroll parallax.
 * Pure CSS animation + a single rAF scroll listener.
 */
export function CodeRain({ containerRef }: { containerRef?: React.RefObject<HTMLElement | null> }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [parallax, setParallax] = useState(0);

  // generate columns once
  const columns = useMemo(() => {
    const COUNT = 14;
    return Array.from({ length: COUNT }, (_, c) => {
      const lines = Array.from({ length: 40 }, (_, i) => ({
        text: randomLine(i + c),
        tone: Math.random() < 0.08 ? "hot" : Math.random() < 0.08 ? "cool" : "dim",
      }));
      return {
        left: `${(c / COUNT) * 100 + Math.random() * 3}%`,
        duration: 14 + Math.random() * 16, // 14–30s
        delay: -Math.random() * 20,
        lines,
      };
    });
  }, []);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const el = containerRef?.current ?? wrapRef.current?.parentElement;
        if (!el) return;
        const rect = el.getBoundingClientRect();
        // progress -1..1 as section moves through viewport
        const p = Math.max(-1, Math.min(1, -rect.top / Math.max(rect.height, 1)));
        setParallax(p);
      });
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [containerRef]);

  return (
    <div
      ref={wrapRef}
      className="code-rain"
      aria-hidden="true"
      style={{
        transform: `translate3d(0, ${parallax * 40}px, 0)`,
        opacity: 1 - Math.abs(parallax) * 0.4,
        transition: "opacity 0.2s linear",
      }}
    >
      {columns.map((col, i) => (
        <div
          key={i}
          className="code-rain__col"
          style={{
            left: col.left,
            animationDuration: `${col.duration}s`,
            animationDelay: `${col.delay}s`,
          }}
        >
          {col.lines.map((l, j) => (
            <span key={j} className={l.tone === "dim" ? undefined : l.tone}>
              {l.text}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
