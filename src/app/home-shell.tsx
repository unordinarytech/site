"use client";

import { useEffect, useRef, useState } from "react";
import { NormalMapFooter } from "./normal-map-footer";
import { ScrambledIntroduction } from "./text-scramble";

const introEnabled = process.env.NEXT_PUBLIC_ENABLE_INTRO !== "false";
const scrambleCharacters = "!<>-_\\/[]{}=+*^?#";
type Project = {
  name: string;
  description: string;
  siteHref?: string;
  sourceHref?: string;
  mark: string;
  status?: "in progress";
};

const projects: Project[] = [
  {
    name: "Furnace",
    description: "A harness tending designed perfection",
    siteHref: "https://furnace.unordinary.software",
    sourceHref: "https://github.com/amoreX/furnace",
    mark: "furnace",
  },
  {
    name: "Rae",
    description: "AI desktop assistant for developers",
    siteHref: "https://www.raeai.app/",
    sourceHref: "https://github.com/rae-app/rae",
    mark: "rae",
  },
  {
    name: "Perch",
    description: "Put an agent in your macOS notch",
    siteHref: "https://perch.unordinary.software/",
    mark: "perch",
  },
  {
    name: "TeamChannel",
    description: "Shared workspaces for teams and agents",
    sourceHref: "https://github.com/kushagra2503/team-channel",
    mark: "team-channel",
    status: "in progress",
  },
];

function ExternalArrow() {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className="h-3 w-3 shrink-0 group-hover:opacity-0"
    >
      <path
        d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10"
        fill="none"
        stroke="currentColor"
        strokeLinecap="square"
      />
    </svg>
  );
}

function ProjectMark({ mark }: { mark: string }) {
  if (mark === "furnace") {
    return (
      <span aria-hidden="true" className="relative h-4 w-4">
        <span className="absolute inset-0 scale-110 bg-foreground [mask-image:url('/furnace-logo.svg')] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]" />
        <span className="absolute inset-0 bg-background [mask-image:url('/furnace-logo.svg')] [mask-position:center] [mask-repeat:no-repeat] [mask-size:contain]" />
      </span>
    );
  }

  if (mark === "perch") {
    return (
      <svg viewBox="0 0 48 46" className="h-4 w-4" aria-hidden="true">
        <path
          d="M25.946 44.938c-.664.845-2.021.375-2.021-.698V33.937a2.26 2.26 0 0 0-2.262-2.262H10.287c-.92 0-1.456-1.04-.92-1.788l7.48-10.471c1.07-1.497 0-3.578-1.842-3.578H1.237c-.92 0-1.456-1.04-.92-1.788L10.013.474c.214-.297.556-.474.92-.474h28.894c.92 0 1.456 1.04.92 1.788l-7.48 10.471c-1.07 1.498 0 3.579 1.842 3.579h11.377c.943 0 1.473 1.088.89 1.83L25.947 44.94z"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinejoin="round"
        />
      </svg>
    );
  }

  if (mark === "rae") {
    return (
      <svg viewBox="0 0 18 18" className="h-4 w-4 fill-none" aria-hidden="true">
        <circle cx="9" cy="9" r="6.5" stroke="currentColor" strokeWidth="2" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 33 33" className="h-4 w-4 fill-none" aria-hidden="true">
      <path
        d="M24.5 30C24.5 28.6044 24.5 27.9067 24.3278 27.3389C23.94 26.0605 22.9395 25.06 21.6611 24.6722C21.0933 24.5 20.3956 24.5 19 24.5H14C12.6044 24.5 11.9067 24.5 11.3389 24.6722C10.0605 25.06 9.06004 26.0605 8.67224 27.3389C8.5 27.9067 8.5 28.6044 8.5 30M21 16.5C21 18.9853 18.9853 21 16.5 21C14.0147 21 12 18.9853 12 16.5C12 14.0147 14.0147 12 16.5 12C18.9853 12 21 14.0147 21 16.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 3C8.5 4.3956 8.5 5.0933 8.6722 5.6611C9.06 6.9395 10.0605 7.94 11.3389 8.3278C11.9067 8.5 12.6044 8.5 14 8.5L19 8.5C20.3956 8.5 21.0934 8.5 21.6611 8.3278C22.9396 7.94 23.94 6.9395 24.3278 5.6611C24.5 5.0933 24.5 4.3956 24.5 3M12 16.5C12 14.0147 14.0147 12 16.5 12C18.9853 12 21 14.0147 21 16.5C21 18.9853 18.9853 21 16.5 21C14.0147 21 12 18.9853 12 16.5Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M30 8.5C28.6044 8.5 27.9067 8.5 27.3389 8.6722C26.0605 9.06 25.06 10.0605 24.6722 11.3389C24.5 11.9067 24.5 12.6044 24.5 14L24.5 19C24.5 20.3956 24.5 21.0933 24.6722 21.6611C25.06 22.9395 26.0605 23.94 27.3389 24.3278C27.9067 24.5 28.6044 24.5 30 24.5M16.5 12C18.9853 12 21 14.0147 21 16.5C21 18.9853 18.9853 21 16.5 21C14.0147 21 12 18.9853 12 16.5C12 14.0147 14.0147 12 16.5 12Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M3 24.5C4.3956 24.5 5.0933 24.5 5.6611 24.3278C6.9395 23.94 7.94 22.9395 8.3278 21.6611C8.5 21.0933 8.5 20.3956 8.5 19L8.5 14C8.5 12.6044 8.5 11.9066 8.3278 11.3389C7.94 10.0604 6.9395 9.06004 5.6611 8.67224C5.0933 8.5 4.3956 8.5 3 8.5M16.5 21C14.0147 21 12 18.9853 12 16.5C12 14.0147 14.0147 12 16.5 12C18.9853 12 21 14.0147 21 16.5C21 18.9853 18.9853 21 16.5 21Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function HoverScrambleText({ children }: { children: string }) {
  const [displayText, setDisplayText] = useState(children);
  const timeoutRef = useRef<ReturnType<typeof setTimeout>>(null);
  const elementRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    let lastUpdate = 0;

    const resetText = () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setDisplayText(children);
    };

    const scrambleWithinRadius = (event: PointerEvent) => {
      const element = elementRef.current;
      const textNode = element?.firstChild;
      const zone = element?.closest("[data-scramble-zone]");
      if (
        !element ||
        !(textNode instanceof Text) ||
        !zone ||
        !(event.target instanceof Node) ||
        !zone.contains(event.target)
      ) {
        resetText();
        return;
      }

      const now = performance.now();
      if (now - lastUpdate < 80) return;
      lastUpdate = now;

      const radius = Math.min(190, Math.max(110, window.innerWidth * 0.14));
      const range = document.createRange();
      const lineBounds = new Map<number, { first: number; last: number }>();
      const characters: { index: number; distance: number; line: number }[] =
        [];

      for (let index = 0; index < children.length; index += 1) {
        if (/\s/.test(children[index])) continue;

        range.setStart(textNode, index);
        range.setEnd(textNode, index + 1);
        const rect = range.getBoundingClientRect();
        if (!rect.width && !rect.height) continue;

        const line = Math.round(rect.top);
        const bounds = lineBounds.get(line);
        if (bounds) {
          bounds.last = index;
        } else {
          lineBounds.set(line, { first: index, last: index });
        }

        const x = Math.max(rect.left, Math.min(event.clientX, rect.right));
        const y = Math.max(rect.top, Math.min(event.clientY, rect.bottom));
        const distance = Math.hypot(event.clientX - x, event.clientY - y);
        if (distance <= radius) {
          characters.push({ index, distance, line });
        }
      }

      const eligibleCharacters = characters.filter(({ index, line }) => {
        const bounds = lineBounds.get(line);
        return bounds && index !== bounds.first && index !== bounds.last;
      });

      if (!eligibleCharacters.length) {
        resetText();
        return;
      }

      eligibleCharacters.sort(
        (first, second) => first.distance - second.distance,
      );
      const selected: typeof eligibleCharacters = [];
      const usedLines = new Set<number>();

      for (const character of eligibleCharacters) {
        if (usedLines.has(character.line)) continue;
        selected.push(character);
        usedLines.add(character.line);
        if (selected.length === 5) break;
      }

      for (const character of eligibleCharacters) {
        if (selected.length === 5) break;
        if (!selected.some(({ index }) => index === character.index)) {
          selected.push(character);
        }
      }

      const output = children.split("");
      for (const { index, distance } of selected) {
        const intensity = 1 - distance / radius;
        if (Math.random() > Math.max(0.25, intensity)) continue;
        output[index] =
          scrambleCharacters[
            Math.floor(Math.random() * scrambleCharacters.length)
          ];
      }

      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      setDisplayText(output.join(""));
      timeoutRef.current = setTimeout(() => setDisplayText(children), 100);
    };

    window.addEventListener("pointermove", scrambleWithinRadius, {
      passive: true,
    });

    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      window.removeEventListener("pointermove", scrambleWithinRadius);
    };
  }, [children]);

  return (
    <span ref={elementRef} aria-label={children}>
      {displayText}
    </span>
  );
}

export function HomeShell() {
  const [phase, setPhase] = useState<"intro" | "leaving" | "home">(
    introEnabled ? "intro" : "home",
  );
  const [pointerSeen, setPointerSeen] = useState(false);
  const introCursorRef = useRef<HTMLDivElement>(null);
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorSquareRef = useRef<HTMLSpanElement>(null);
  const ghostCursorOneRef = useRef<HTMLDivElement>(null);
  const ghostCursorTwoRef = useRef<HTMLDivElement>(null);
  const ghostCursorThreeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const introCursor = introCursorRef.current;
    const cursor = cursorRef.current;
    const square = cursorSquareRef.current;
    const ghosts = [
      ghostCursorOneRef.current,
      ghostCursorTwoRef.current,
      ghostCursorThreeRef.current,
    ].filter((ghost): ghost is HTMLDivElement => ghost !== null);
    if (!introCursor || !cursor || !square || ghosts.length !== 3) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let frame = 0;
    let animating = false;
    const ghostState = ghosts.map((element, index) => ({
      element,
      x: targetX,
      y: targetY,
      interval: 32 * 2 ** index,
      lastFrame: 0,
    }));

    const setPosition = (element: HTMLElement, x: number, y: number) => {
      element.style.setProperty("--cursor-x", `${x}px`);
      element.style.setProperty("--cursor-y", `${y}px`);
    };

    setPosition(cursor, targetX, targetY);
    setPosition(introCursor, targetX, targetY);
    ghostState.forEach(({ element }) => setPosition(element, targetX, targetY));

    const moveGhosts = (time: number) => {
      let settled = true;

      for (const ghost of ghostState) {
        if (time - ghost.lastFrame < ghost.interval) {
          settled = false;
          continue;
        }

        ghost.x += (targetX - ghost.x) * 0.38;
        ghost.y += (targetY - ghost.y) * 0.38;
        if (Math.abs(targetX - ghost.x) < 0.5) ghost.x = targetX;
        if (Math.abs(targetY - ghost.y) < 0.5) ghost.y = targetY;
        setPosition(ghost.element, ghost.x, ghost.y);
        ghost.lastFrame = time;

        if (ghost.x !== targetX || ghost.y !== targetY) settled = false;
      }

      if (settled) {
        animating = false;
        return;
      }

      frame = requestAnimationFrame(moveGhosts);
    };

    const startGhostAnimation = () => {
      if (animating) return;
      animating = true;
      frame = requestAnimationFrame(moveGhosts);
    };

    const moveCursor = (event: PointerEvent) => {
      const target =
        event.target instanceof Element
          ? event.target.closest("a, button, [data-cursor-target]")
          : null;
      const bounds = target?.getBoundingClientRect();
      const x = bounds ? bounds.left + bounds.width / 2 : event.clientX;
      const y = bounds ? bounds.top + bounds.height / 2 : event.clientY;

      cursor.style.opacity = "1";
      square.style.opacity = bounds ? "0" : "1";
      setPosition(cursor, x, y);
      setPosition(introCursor, event.clientX, event.clientY);
      setPointerSeen(true);
      targetX = x;
      targetY = y;
      ghosts.forEach((ghost) => {
        ghost.style.opacity = "1";
      });
      startGhostAnimation();
    };

    const hideCursor = () => {
      cursor.style.opacity = "0";
      ghosts.forEach((ghost) => {
        ghost.style.opacity = "0";
      });
    };

    window.addEventListener("pointermove", moveCursor, { passive: true });
    window.addEventListener("blur", hideCursor);
    document.addEventListener("mouseleave", hideCursor);

    return () => {
      window.removeEventListener("pointermove", moveCursor);
      window.removeEventListener("blur", hideCursor);
      document.removeEventListener("mouseleave", hideCursor);
      cancelAnimationFrame(frame);
    };
  }, []);

  const handleIntroComplete = () => {
    setPhase("leaving");
    setTimeout(() => setPhase("home"), 700);
  };

  return (
    <>
      <div
        ref={introCursorRef}
        aria-hidden="true"
        className={`pointer-events-none fixed inset-0 z-50 hidden transition-opacity duration-500 md:block ${pointerSeen && phase === "intro" ? "opacity-100" : "opacity-0"}`}
      >
        <span className="absolute left-[calc(var(--cursor-x)-6px)] top-[calc(var(--cursor-y)-6px)] h-3 w-3 scale-[0.25] bg-white" />
      </div>
      {introEnabled && (
        <div
          className="fixed inset-0 flex items-center justify-center p-8 transition-opacity duration-[600ms] motion-reduce:transition-none"
          aria-hidden={phase !== "intro"}
          style={{
            opacity: phase === "intro" ? 1 : 0,
            pointerEvents: phase === "intro" ? "auto" : "none",
          }}
        >
          <h1 className="relative z-[60] m-0 select-none text-center text-[clamp(0.8rem,1.7vw,2.1rem)] font-thin leading-[1.15] tracking-[-0.04em]">
            <ScrambledIntroduction onComplete={handleIntroComplete} />
          </h1>
        </div>
      )}

      <div
        className="no-scrollbar fixed inset-0 overflow-y-auto overscroll-none transition-opacity duration-[600ms] motion-reduce:transition-none"
        aria-hidden={phase !== "home"}
        style={{
          opacity: phase === "home" ? 1 : 0,
          pointerEvents: phase === "home" ? "auto" : "none",
          transitionDelay: phase === "home" ? "0.1s" : "0s",
        }}
      >
        <div
          ref={cursorRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-50 hidden opacity-0 transition-opacity duration-500 md:block"
        >
          <span className="absolute left-[var(--cursor-x)] top-0 h-full w-[0.5px] bg-accent mix-blend-multiply" />
          <span className="absolute left-0 top-[var(--cursor-y)] h-[0.5px] w-full bg-accent mix-blend-multiply" />
          <span
            ref={cursorSquareRef}
            className="absolute left-[calc(var(--cursor-x)-6px)] top-[calc(var(--cursor-y)-6px)] h-3 w-3 bg-accent"
          />
        </div>
        <div
          ref={ghostCursorOneRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 hidden opacity-0 transition-opacity duration-500 md:block"
        >
          <span className="absolute left-[var(--cursor-x)] top-0 h-full w-[0.5px] bg-accent/50 mix-blend-multiply" />
          <span className="absolute left-0 top-[var(--cursor-y)] h-[0.5px] w-full bg-accent/50 mix-blend-multiply" />
        </div>
        <div
          ref={ghostCursorTwoRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 hidden opacity-0 transition-opacity duration-500 md:block"
        >
          <span className="absolute left-[var(--cursor-x)] top-0 h-full w-[0.5px] bg-accent/25 mix-blend-multiply" />
          <span className="absolute left-0 top-[var(--cursor-y)] h-[0.5px] w-full bg-accent/25 mix-blend-multiply" />
        </div>
        <div
          ref={ghostCursorThreeRef}
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 hidden opacity-0 transition-opacity duration-500 md:block"
        >
          <span className="absolute left-[var(--cursor-x)] top-0 h-full w-[0.5px] bg-accent/10 mix-blend-multiply" />
          <span className="absolute left-0 top-[var(--cursor-y)] h-[0.5px] w-full bg-accent/10 mix-blend-multiply" />
        </div>
        <section className="relative z-[60] grid min-h-[100dvh] grid-rows-[auto_minmax(30dvh,1fr)]">
          <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(20rem,0.65fr)]">
            <div className="w-full p-6 md:p-12">
              <div data-scramble-zone className="max-w-[68ch]">
            <h1 className="m-0 mb-10 text-[clamp(0.85rem,1.15vw,1.47rem)] font-thin leading-[1.4] tracking-[-0.03em]">
              <HoverScrambleText>Unordinary Software</HoverScrambleText>
            </h1>

            <p className="mb-6 text-[clamp(0.75rem,1vw,1.33rem)] font-thin leading-[1.85] tracking-[-0.02em]">
              <HoverScrambleText>Welcome, stranger.</HoverScrambleText>
            </p>

            <p className="mb-6 text-[clamp(0.75rem,1vw,1.33rem)] font-thin leading-[1.85] tracking-[-0.02em]">
              <HoverScrambleText>
                {"We build and ship solutions to our own problems, in the open. They tend to be problems other engineers and developers have too. Most of what we make is open source, so feel free to browse our projects on "}
              </HoverScrambleText>
              <a
                href="https://github.com/unordinary"
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-[70] inline-block px-1 text-foreground underline decoration-[1px] decoration-foreground underline-offset-4 hover:bg-accent hover:text-background hover:font-normal hover:decoration-background focus-visible:bg-accent focus-visible:text-background focus-visible:outline-1 focus-visible:outline-foreground focus-visible:outline-offset-2"
              >
                GitHub
              </a>
              <HoverScrambleText>
                {". If something makes your heart flutter, a star is always appreciated."}
              </HoverScrambleText>
            </p>

            <p className="mb-8 text-[clamp(0.75rem,1vw,1.33rem)] font-thin leading-[1.85] tracking-[-0.02em]">
              <HoverScrambleText>
                {"If you want to get in touch, say hello wherever you find us."}
              </HoverScrambleText>
            </p>

            <p className="mb-4 text-[clamp(0.75rem,1vw,1.33rem)] font-thin leading-[1.85] tracking-[-0.02em]">
              <HoverScrambleText>
                Just kidding, here are our profiles.
              </HoverScrambleText>
            </p>

            <ul className="m-0 list-none p-0 text-[clamp(0.75rem,1vw,1.33rem)] font-thin tracking-[-0.02em]">
              <li>
                <a
                  href="https://x.com/nihaliscoding/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative z-[70] flex min-h-11 items-center py-2 hover:bg-accent hover:text-background hover:font-normal md:min-h-0"
                >
                  <span className="flex items-center gap-2">
                    <ExternalArrow />
                  Nihal Rahman
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/Finetunedxd"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative z-[70] flex min-h-11 items-center py-2 hover:bg-accent hover:text-background hover:font-normal md:min-h-0"
                >
                  <span className="flex items-center gap-2">
                    <ExternalArrow />
                  Kushagra
                  </span>
                </a>
              </li>
              <li>
                <a
                  href="https://x.com/ronish1o"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group relative z-[70] flex min-h-11 items-center py-2 hover:bg-accent hover:text-background hover:font-normal md:min-h-0"
                >
                  <span className="flex items-center gap-2">
                    <ExternalArrow />
                  Ronish Rohan
                  </span>
                </a>
              </li>
            </ul>
              </div>
            </div>

            <aside className="w-full border-t border-foreground/25 p-6 text-left md:p-12 lg:border-t-0">
              <h2 className="m-0 mb-5 text-right text-[clamp(0.85rem,1.15vw,1.47rem)] font-thin leading-[1.4] tracking-[-0.03em]">
                Projects
              </h2>
              <ul className="m-0 list-none p-0 text-[clamp(0.75rem,1vw,1.33rem)] font-thin tracking-[-0.02em]">
                {projects.map((project) => (
                  <li key={project.name}>
                    <div className="py-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center text-foreground">
                          <ProjectMark mark={project.mark} />
                        </span>
                        <span>
                          {project.name}
                          {project.status && (
                            <span className="text-foreground/55">
                              {" "}
                              ({project.status})
                            </span>
                          )}
                        </span>
                      </div>
                      <p className="mb-3 mt-2 text-[clamp(0.75rem,0.9vw,1.01rem)] font-thin leading-[1.4] text-foreground/55">
                        {project.description}
                      </p>
                      <div className="flex gap-2">
                        {project.siteHref && (
                          <a
                            href={project.siteHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative z-[70] inline-flex min-h-11 items-center border border-foreground/30 px-2 py-1 text-[clamp(0.75rem,0.8vw,0.95rem)] font-thin hover:border-accent hover:bg-accent hover:text-background hover:font-normal md:min-h-0"
                          >
                            Visit site
                          </a>
                        )}
                        {project.sourceHref && (
                          <a
                            href={project.sourceHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative z-[70] inline-flex min-h-11 items-center border border-foreground/30 px-2 py-1 text-[clamp(0.75rem,0.8vw,0.95rem)] font-thin hover:border-accent hover:bg-accent hover:text-background hover:font-normal md:min-h-0"
                          >
                            View source
                          </a>
                        )}
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
          <div
            aria-hidden="true"
            className="min-h-[30dvh]"
          />
        </section>

        <footer className="relative isolate aspect-[3/1] min-h-0 overflow-hidden bg-background">
          <NormalMapFooter />
        </footer>
      </div>
    </>
  );
}
