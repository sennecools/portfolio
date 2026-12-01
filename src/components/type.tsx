import type { CSSProperties } from "react";

/**
 * Mono text that types itself out once, with the vermilion caret riding its edge. CSS only (see
 * "Type-on" in globals.css): the text is in the DOM from the first byte, so search engines and
 * screen readers get it whole, and under reduced motion it is simply there.
 */
export function Type({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={className ? `type ${className}` : "type"} style={{ "--n": text.length, "--td": `${delay}ms` } as CSSProperties}>
      <span className="type__t">{text}</span>
    </span>
  );
}
