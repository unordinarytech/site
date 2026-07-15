"use client";

import { useEffect, useRef, useState } from "react";
import { NormalMapFooter } from "./normal-map-footer";
import { ScrambledIntroduction } from "./text-scramble";

const introEnabled = process.env.NEXT_PUBLIC_ENABLE_INTRO !== "false";
const scrambleCharacters = "!<>-_\\/[]{}=+*^?#";
const projects = [
  {
    name: "Furnace",
    description: "A harness tending designed perfection",
    siteHref: "https://getfurnace.vercel.app/",
    sourceHref: "https://github.com/amoreX/furnace",
    mark: "furnace",
  },
  {
    name: "Perch",
    description: "Put an agent in your macOS notch",
    sourceHref: "https://github.com/amoreX/perch",
    mark: "perch",
  },
  {
    name: "Flash",
    description: "Agentic mail, for everyone",
    sourceHref: "https://github.com/ronishrohan/flash",
    mark: "flash",
  },
  {
    name: "TeamChannel",
    description: "Shared workspaces for teams and agents",
    sourceHref: "https://github.com/kushagra2503/team-channel",
    mark: "team-channel",
  },
];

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

  if (mark === "flash") {
    return (
      <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none" aria-hidden="true">
        <path
          d="M10.4995 13.5001L20.9995 3.00005M10.6271 13.8281L13.2552 20.5861C13.4867 21.1815 13.6025 21.4791 13.7693 21.566C13.9139 21.6414 14.0862 21.6415 14.2308 21.5663C14.3977 21.4796 14.5139 21.1821 14.7461 20.587L21.3364 3.69925C21.5461 3.16207 21.6509 2.89348 21.5935 2.72185C21.5437 2.5728 21.4268 2.45583 21.2777 2.40604C21.1061 2.34871 20.8375 2.45352 20.3003 2.66315L3.41258 9.25349C2.8175 9.48572 2.51997 9.60183 2.43326 9.76873C2.35809 9.91342 2.35819 10.0857 2.43353 10.2303C2.52043 10.3971 2.81811 10.5128 3.41345 10.7444L10.1715 13.3725C10.2923 13.4195 10.3527 13.443 10.4036 13.4793C10.4487 13.5114 10.4881 13.5509 10.5203 13.596C10.5566 13.6468 10.5801 13.7073 10.6271 13.8281Z"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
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
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const resetText = () => {
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDisplayText(children);
  };

  const scrambleAtPointer = (event: React.PointerEvent<HTMLSpanElement>) => {
    const element = elementRef.current;
    if (!element) return;

    const caretPosition = document.caretPositionFromPoint?.(
      event.clientX,
      event.clientY,
    );
    const legacyRange = (
      document as Document & {
        caretRangeFromPoint?: (x: number, y: number) => Range | null;
      }
    ).caretRangeFromPoint?.(event.clientX, event.clientY);
    const caretNode = caretPosition?.offsetNode ?? legacyRange?.startContainer;
    const caretOffset = caretPosition?.offset ?? legacyRange?.startOffset;
    const textNode = element.firstChild;
    const center =
      caretNode === textNode && caretOffset !== undefined
        ? Math.min(caretOffset, children.length)
        : caretNode === element && caretOffset !== undefined
          ? caretOffset === 0
            ? 0
            : children.length
          : Math.floor(children.length / 2);
    const length = 4 + Math.floor(Math.random() * 2);
    const start = Math.max(0, Math.min(children.length - length, center - 2));

    if (textNode instanceof Text) {
      const lineRange = document.createRange();
      const lineStart = Math.min(start, children.length - 1);
      lineRange.setStart(textNode, lineStart);
      lineRange.setEnd(textNode, lineStart + 1);
      const initialLine = lineRange.getBoundingClientRect().top;

      for (
        let index = lineStart + 1;
        index < Math.min(lineStart + length + 1, children.length);
        index += 1
      ) {
        lineRange.setStart(textNode, index);
        lineRange.setEnd(textNode, index + 1);
        if (Math.abs(lineRange.getBoundingClientRect().top - initialLine) > 1) {
          resetText();
          return;
        }
      }
    }

    const replacement = Array.from(
      { length },
      () =>
        scrambleCharacters[
          Math.floor(Math.random() * scrambleCharacters.length)
        ],
    ).join("");

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    setDisplayText(
      `${children.slice(0, start)}${replacement}${children.slice(start + length)}`,
    );
    timeoutRef.current = setTimeout(() => setDisplayText(children), 85);
  };

  return (
    <span
      ref={elementRef}
      aria-label={children}
      onPointerMove={scrambleAtPointer}
      onPointerLeave={resetText}
    >
      {displayText}
    </span>
  );
}

export function HomeShell() {
  const [phase, setPhase] = useState<"intro" | "leaving" | "home">(
    introEnabled ? "intro" : "home",
  );
  const cursorRef = useRef<HTMLDivElement>(null);
  const cursorSquareRef = useRef<HTMLSpanElement>(null);
  const ghostCursorOneRef = useRef<HTMLDivElement>(null);
  const ghostCursorTwoRef = useRef<HTMLDivElement>(null);
  const ghostCursorThreeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cursor = cursorRef.current;
    const square = cursorSquareRef.current;
    const ghosts = [
      ghostCursorOneRef.current,
      ghostCursorTwoRef.current,
      ghostCursorThreeRef.current,
    ].filter((ghost): ghost is HTMLDivElement => ghost !== null);
    if (!cursor || !square || ghosts.length !== 3) return;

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
        ref={cursorRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-50 opacity-0"
      >
        <span className="absolute left-[var(--cursor-x)] top-0 h-full w-[0.5px] bg-accent" />
        <span className="absolute left-0 top-[var(--cursor-y)] h-[0.5px] w-full bg-accent" />
        <span
          ref={cursorSquareRef}
          className="absolute left-[calc(var(--cursor-x)-6px)] top-[calc(var(--cursor-y)-6px)] h-3 w-3 bg-accent"
        />
      </div>
      <div
        ref={ghostCursorOneRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 opacity-0"
      >
        <span className="absolute left-[var(--cursor-x)] top-0 h-full w-[0.5px] bg-accent/50" />
        <span className="absolute left-0 top-[var(--cursor-y)] h-[0.5px] w-full bg-accent/50" />
      </div>
      <div
        ref={ghostCursorTwoRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 opacity-0"
      >
        <span className="absolute left-[var(--cursor-x)] top-0 h-full w-[0.5px] bg-accent/25" />
        <span className="absolute left-0 top-[var(--cursor-y)] h-[0.5px] w-full bg-accent/25" />
      </div>
      <div
        ref={ghostCursorThreeRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 opacity-0"
      >
        <span className="absolute left-[var(--cursor-x)] top-0 h-full w-[0.5px] bg-accent/10" />
        <span className="absolute left-0 top-[var(--cursor-y)] h-[0.5px] w-full bg-accent/10" />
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
          <h1 className="relative z-[60] m-0 text-center text-[clamp(0.9rem,2vw,1.5rem)] font-thin leading-[1.15] tracking-[-0.04em]">
            <ScrambledIntroduction onComplete={handleIntroComplete} />
          </h1>
        </div>
      )}

      <div
        className="fixed inset-0 overflow-y-auto overscroll-none transition-opacity duration-[600ms] motion-reduce:transition-none"
        aria-hidden={phase !== "home"}
        style={{
          opacity: phase === "home" ? 1 : 0,
          pointerEvents: phase === "home" ? "auto" : "none",
          transitionDelay: phase === "home" ? "0.1s" : "0s",
        }}
      >
        <section className="min-h-[100dvh] p-12">
          <div className="relative z-[60] grid gap-16 lg:grid-cols-[minmax(0,68ch)_minmax(20rem,28rem)] lg:gap-20 lg:justify-between">
            <div className="max-w-[68ch]">
            <p className="mb-10 text-[1.05rem] font-thin leading-[1.4] tracking-[-0.03em]">
              <HoverScrambleText>Unordinary Software</HoverScrambleText>
            </p>

            <p className="mb-6 text-[0.95rem] font-thin leading-[1.85] tracking-[-0.02em]">
              <HoverScrambleText>Welcome, stranger.</HoverScrambleText>
            </p>

            <p className="mb-6 text-[0.95rem] font-thin leading-[1.85] tracking-[-0.02em]">
              <HoverScrambleText>
                {"We build and ship solutions to our own problems, in the open. They tend to be problems other engineers and developers have too. Most of what we make is open source, so feel free to browse our projects on "}
              </HoverScrambleText>
              <a
                href="https://github.com/unordinary"
                target="_blank"
                rel="noopener noreferrer"
                className="text-foreground underline decoration-[1px] decoration-foreground underline-offset-4 hover:text-accent hover:decoration-accent focus-visible:outline-1 focus-visible:outline-foreground focus-visible:outline-offset-2"
              >
                GitHub
              </a>
              <HoverScrambleText>
                {". If something makes your heart flutter, a star is always appreciated."}
              </HoverScrambleText>
            </p>

            <p className="mb-8 text-[0.95rem] font-thin leading-[1.85] tracking-[-0.02em]">
              <HoverScrambleText>
                {"If you want to get in touch, say hello wherever you find us."}
              </HoverScrambleText>
            </p>

            <p className="mb-4 text-[0.95rem] font-thin leading-[1.85] tracking-[-0.02em]">
              <HoverScrambleText>
                Just kidding, here are our profiles.
              </HoverScrambleText>
            </p>

            <ul className="m-0 list-none p-0 text-[0.95rem] font-thin tracking-[-0.02em]">
              <li
                data-cursor-target
                className="cursor-pointer py-2 hover:bg-accent hover:text-background hover:font-normal"
              >
                Nihal Rahman
              </li>
              <li
                data-cursor-target
                className="cursor-pointer border-t border-foreground/25 py-2 hover:bg-accent hover:text-background hover:font-normal"
              >
                Kushagra
              </li>
              <li
                data-cursor-target
                className="cursor-pointer border-t border-foreground/25 py-2 hover:bg-accent hover:text-background hover:font-normal"
              >
                Ronish Rohan
              </li>
            </ul>
            </div>

            <aside className="w-full max-w-[28rem] justify-self-end text-left">
              <p className="mb-5 text-right text-[1.05rem] font-thin leading-[1.4] tracking-[-0.03em]">
                Projects
              </p>
              <ul className="m-0 list-none p-0 text-[0.95rem] font-thin tracking-[-0.02em]">
                {projects.map((project, index) => (
                  <li
                    key={project.name}
                    className={index === 0 ? "" : "border-t border-foreground/25"}
                  >
                    <div className="py-4">
                      <div className="flex items-center gap-3">
                        <span className="flex h-5 w-5 shrink-0 items-center justify-center text-foreground">
                          <ProjectMark mark={project.mark} />
                        </span>
                        <span>{project.name}</span>
                      </div>
                      <p className="mb-3 mt-2 text-[0.72rem] font-thin leading-[1.4] text-foreground/55">
                        {project.description}
                      </p>
                      <div className="flex gap-2">
                        {project.siteHref && (
                          <a
                            href={project.siteHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="border border-foreground/30 px-2 py-1 text-[0.68rem] font-thin hover:border-accent hover:bg-accent hover:text-background hover:font-normal"
                          >
                            Visit site
                          </a>
                        )}
                        <a
                          href={project.sourceHref}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="border border-foreground/30 px-2 py-1 text-[0.68rem] font-thin hover:border-accent hover:bg-accent hover:text-background hover:font-normal"
                        >
                          View source
                        </a>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </aside>
          </div>
        </section>

        <footer className="relative isolate h-[400px] min-h-[400px] overflow-hidden bg-background">
          <NormalMapFooter />
        </footer>
      </div>
    </>
  );
}
