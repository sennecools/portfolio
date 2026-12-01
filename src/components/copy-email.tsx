"use client";

import { useEffect, useRef, useState } from "react";
import { useTypeOn } from "@/components/use-type-on";

type Props = { email: string; t: { copy: string; copied: string; copyLabel: string; copiedNote: string } };

/** "Copy" next to the address: on click the label types "Copied", then types back. The box has a fixed width. */
export function CopyEmail({ email, t }: Props) {
  const [done, setDone] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const label = useTypeOn(done ? t.copied : t.copy);

  useEffect(() => () => clearTimeout(timer.current), []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
    } catch {
      return;
    }
    setDone(true);
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setDone(false), 1800);
  };

  return (
    <>
      <button type="button" className="t-meta contact__copy" onClick={copy} aria-label={t.copyLabel}>
        <span aria-hidden="true">{label.shown}</span>
        {label.typing && <span className="caret" aria-hidden="true" />}
      </button>
      <span className="sr-only" aria-live="polite">
        {done ? t.copiedNote : ""}
      </span>
    </>
  );
}
