"use client";

import { useEffect, useRef, useState } from "react";
import { site } from "@/content/site";

type Labels = { title: string; download: string; openTab: string; close: string };

/** Every CV on the site, in any language: a link to one of these opens the dialog. */
const CV_FILES = new Set<string>(Object.values(site.links.cv));

/**
 * Shows the CV in a dialog over the page instead of taking the visitor away from the site.
 * It listens for clicks on any link to a CV file, so the links themselves stay plain `<a>` tags
 * that still open the PDF in a new tab without JavaScript, and on browsers that cannot show a
 * PDF inline (most phones), where the dialog would stay empty.
 */
export function CvDialog({ labels }: { labels: Labels }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [src, setSrc] = useState<string | null>(null);

  useEffect(() => {
    if (!navigator.pdfViewerEnabled) return;
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const link = (e.target as Element | null)?.closest?.("a[href]");
      const href = link?.getAttribute("href");
      // The dialog's own Download and Open in new tab links point at the same file: let those through.
      if (!href || !CV_FILES.has(href) || link?.closest(".cvd")) return;
      e.preventDefault();
      setSrc(href);
      dialog.current?.showModal();
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // The page behind does not scroll while the dialog is open.
  useEffect(() => {
    const el = dialog.current;
    if (!el) return;
    const onClose = () => {
      document.documentElement.style.overflow = "";
      setSrc(null);
    };
    el.addEventListener("close", onClose);
    return () => el.removeEventListener("close", onClose);
  }, []);
  useEffect(() => {
    if (src) document.documentElement.style.overflow = "hidden";
  }, [src]);

  return (
    <dialog
      ref={dialog}
      className="cvd"
      aria-label={labels.title}
      // A click on the backdrop lands on the dialog element itself: close.
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      <div className="cvd__bar">
        <p className="t-meta cvd__title">{labels.title}</p>
        <div className="cvd__actions t-ui">
          {src && (
            <>
              <a className="t-link" href={src} download>
                {labels.download}
              </a>
              <a className="t-link" href={src} target="_blank" rel="noreferrer">
                {labels.openTab}
              </a>
            </>
          )}
          <button type="button" className="cvd__close" aria-label={labels.close} onClick={() => dialog.current?.close()}>
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
              <path d="M3 3l10 10M13 3L3 13" />
            </svg>
          </button>
        </div>
      </div>
      {src && <iframe className="cvd__frame" src={`${src}#view=FitH&toolbar=0`} title={labels.title} />}
    </dialog>
  );
}
