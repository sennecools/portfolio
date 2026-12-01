"use client";

import { useEffect, useRef, useState } from "react";

/** Milliseconds per character for everything that types itself out. */
export const TYPE_SPEED = 22;

/** Shows `text`, and types it out again each time it changes (never on first render). Instant under reduced motion. */
export function useTypeOn(text: string) {
  const [shown, setShown] = useState(text);
  const [typing, setTyping] = useState(false);
  const last = useRef(text);

  useEffect(() => {
    if (last.current === text) return;
    last.current = text;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setShown(text);
      setTyping(false);
      return;
    }
    let n = 0;
    setShown("");
    setTyping(true);
    const id = setInterval(() => {
      n += 1;
      setShown(text.slice(0, n));
      if (n >= text.length) {
        clearInterval(id);
        setTyping(false);
      }
    }, TYPE_SPEED);
    return () => clearInterval(id);
  }, [text]);

  return { shown, typing };
}
