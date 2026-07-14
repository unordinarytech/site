"use client";

import { useState } from "react";
import { ScrambledIntroduction } from "./text-scramble";

export function HomeShell() {
  const [phase, setPhase] = useState<"intro" | "leaving" | "home">("intro");

  const handleIntroComplete = () => {
    setPhase("leaving");
    setTimeout(() => setPhase("home"), 700);
  };

  return (
    <>
      <div
        className="fixed inset-0 flex items-center justify-center p-8 transition-opacity duration-[600ms] motion-reduce:transition-none"
        aria-hidden={phase !== "intro"}
        style={{
          opacity: phase === "intro" ? 1 : 0,
          pointerEvents: phase === "intro" ? "auto" : "none",
        }}
      >
        <h1 className="m-0 text-center text-[clamp(0.9rem,2vw,1.5rem)] font-thin leading-[1.15] tracking-[-0.04em]">
          <ScrambledIntroduction onComplete={handleIntroComplete} />
        </h1>
      </div>

      <div
        className="fixed inset-0 overflow-y-auto p-12 transition-opacity duration-[600ms] motion-reduce:transition-none"
        aria-hidden={phase !== "home"}
        style={{
          opacity: phase === "home" ? 1 : 0,
          pointerEvents: phase === "home" ? "auto" : "none",
          transitionDelay: phase === "home" ? "0.1s" : "0s",
        }}
      >
        <div className="max-w-[68ch]">
          <p className="mb-10 text-[1.05rem] font-thin leading-[1.4] tracking-[-0.03em]">
            Unordinary Software
          </p>

          <p className="mb-6 text-[0.95rem] font-thin leading-[1.85] tracking-[-0.02em]">
            Welcome, stranger.
          </p>

          <p className="mb-6 text-[0.95rem] font-thin leading-[1.85] tracking-[-0.02em]">
            We build and ship solutions to our own problems, in the open. They
            tend to be problems other engineers and developers have too. Most
            of what we make is open source, so feel free to browse our projects
            on{" "}
            <a
              href="https://github.com/unordinary"
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline decoration-foreground underline-offset-4 transition-colors duration-200 hover:text-accent focus-visible:outline-1 focus-visible:outline-foreground focus-visible:outline-offset-2"
            >
              GitHub
            </a>
            . If you find an issue, contribute if you feel like it. If you find
            something useful, a star is always appreciated.
          </p>

          <p className="mb-0 text-[0.95rem] font-thin leading-[1.85] tracking-[-0.02em]">
            If you want to get in touch, say hello wherever you find us.
          </p>
        </div>
      </div>
    </>
  );
}
