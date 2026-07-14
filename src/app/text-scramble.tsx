"use client";

import { useEffect, useRef } from "react";

const phrases = [
  "Hello, stranger",
  "this is Unordinary Software",
  "look around",
  "something may be useful",
];

const escapeHtml = (value: string) =>
  value.replace(
    /[&<>"']/g,
    (character) =>
      ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;",
      })[character] ?? character,
  );

type QueueItem = {
  from: string;
  to: string;
  start: number;
  end: number;
  char?: string;
};

class TextScramble {
  private readonly element: HTMLElement;
  private readonly chars = "!<>-_\\/[]{}=+*^?#________";
  private queue: QueueItem[] = [];
  private frame = 0;
  private frameRequest?: number;
  private resolve?: () => void;

  constructor(element: HTMLElement) {
    this.element = element;
    this.update = this.update.bind(this);
  }

  setText(newText: string) {
    const oldText = this.element.innerText;
    const length = Math.max(oldText.length, newText.length);
    const promise = new Promise<void>((resolve) => {
      this.resolve = resolve;
    });

    this.queue = Array.from({ length }, (_, index) => {
      const from = oldText[index] || "";
      const to = newText[index] || "";
      const start = Math.floor(Math.random() * 40);
      const end = start + Math.floor(Math.random() * 40);

      return { from, to, start, end };
    });

    if (this.frameRequest !== undefined) {
      cancelAnimationFrame(this.frameRequest);
    }

    this.frame = 0;
    this.update();
    return promise;
  }

  stop() {
    if (this.frameRequest !== undefined) {
      cancelAnimationFrame(this.frameRequest);
    }
  }

  private update() {
    let output = "";
    let complete = 0;

    for (const item of this.queue) {
      if (this.frame >= item.end) {
        complete += 1;
        output += escapeHtml(item.to);
      } else if (this.frame >= item.start) {
        if (!item.char || Math.random() < 0.28) {
          item.char = this.randomChar();
        }
        output += `<span class="opacity-30">${escapeHtml(item.char)}</span>`;
      } else {
        output += escapeHtml(item.from);
      }
    }

    this.element.innerHTML = output;

    if (complete === this.queue.length) {
      this.resolve?.();
      return;
    }

    this.frameRequest = requestAnimationFrame(this.update);
    this.frame += 1;
  }

  private randomChar() {
    return this.chars[Math.floor(Math.random() * this.chars.length)];
  }
}

export function ScrambledIntroduction({
  onComplete,
}: {
  onComplete?: () => void;
}) {
  const textRef = useRef<HTMLSpanElement>(null);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onCompleteRef.current = onComplete;
  }, [onComplete]);

  useEffect(() => {
    const element = textRef.current;
    if (!element) return;

    const scramble = new TextScramble(element);
    let timeout: ReturnType<typeof setTimeout>;
    let cancelled = false;
    let counter = 0;

    const next = async () => {
      await scramble.setText(phrases[counter]);
      if (cancelled) return;

      counter += 1;

      if (counter < phrases.length) {
        timeout = setTimeout(next, 900);
      } else {
        timeout = setTimeout(() => {
          if (!cancelled) onCompleteRef.current?.();
        }, 1000);
      }
    };

    next();

    return () => {
      cancelled = true;
      clearTimeout(timeout);
      scramble.stop();
    };
  }, []);

  return (
    <>
      <span className="sr-only">
        Hello, stranger. This is Unordinary Software. Look around. Something
        may be useful.
      </span>
      <span
        ref={textRef}
        className="inline motion-reduce:hidden"
        aria-hidden="true"
      />
      <span
        className="hidden motion-reduce:inline"
        aria-hidden="true"
      >
        Hello, stranger
        <br />
        this is Unordinary Software
        <br />
        look around
        <br />
        something may be useful
      </span>
    </>
  );
}
