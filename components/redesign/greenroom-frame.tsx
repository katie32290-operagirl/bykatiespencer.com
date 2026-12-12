"use client";

import { useEffect, useState } from "react";
import { C, SANS } from "./chrome";

/** The GreenRoom product in a clean branded frame (no browser costume). The
 *  thumbnail scrolls; clicking it opens a larger, scrollable lightbox (Esc or
 *  click-outside to close). Kept separate from the row's site link so the two
 *  don't fight. */

function ExpandIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden>
      <path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

export function GreenRoomFrame({ src, className }: { src: string; className?: string }) {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [open]);

  return (
    <div className={className}>
      <div style={{ position: "relative", border: `1.5px solid ${C.ox}`, overflow: "hidden", background: C.cream, boxShadow: "0 18px 40px -24px rgba(110,20,13,0.5)" }}>
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Expand the GreenRoom product view"
          style={{ display: "block", width: "100%", aspectRatio: "4 / 3", overflowY: "auto", background: C.cream, border: "none", padding: 0, cursor: "zoom-in" }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={src} alt="GreenRoom — a donor account overview" style={{ display: "block", width: "100%", height: "auto" }} />
        </button>
        <span
          aria-hidden
          style={{ position: "absolute", top: 12, right: 12, display: "inline-flex", alignItems: "center", gap: 6, padding: "5px 10px", background: C.ox, color: C.cream, fontFamily: SANS, fontSize: 11, letterSpacing: ".06em", textTransform: "uppercase", pointerEvents: "none" }}
        >
          <ExpandIcon /> Expand
        </span>
      </div>

      {open && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="GreenRoom product view"
          onClick={() => setOpen(false)}
          style={{ position: "fixed", inset: 0, zIndex: 60, background: "rgba(46,8,5,0.86)", display: "flex", alignItems: "center", justifyContent: "center", padding: "clamp(16px,4vw,48px)" }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            style={{ position: "relative", width: "min(940px, 96vw)", maxHeight: "92vh", overflowY: "auto", border: `1.5px solid ${C.ox}`, background: C.cream, boxShadow: "0 40px 80px -30px rgba(0,0,0,0.6)" }}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close"
              style={{ position: "absolute", top: 12, right: 12, zIndex: 2, width: 32, height: 32, borderRadius: "50%", border: "none", background: C.cream, color: C.ox, fontSize: 20, lineHeight: 1, cursor: "pointer", boxShadow: "0 2px 10px rgba(22,17,13,0.25)" }}
              className="transition-opacity hover:opacity-60"
            >
              &times;
            </button>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={src} alt="GreenRoom — a donor account overview, expanded" style={{ display: "block", width: "100%", height: "auto" }} />
          </div>
        </div>
      )}
    </div>
  );
}
