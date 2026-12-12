"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { C, SANS, SERIF } from "./tokens";

/* Fire a GA4 event if gtag is present. */
export function ga(event: string, params?: Record<string, string>) {
  if (typeof window !== "undefined") {
    const w = window as unknown as { gtag?: (...a: unknown[]) => void };
    w.gtag?.("event", event, params ?? {});
  }
}

/** Payhip overlay-checkout buy button. The Payhip script (loaded on the page)
 *  intercepts the click to open the overlay; the GA event still fires. */
export function BuyButton({ productId = "ocvs9", productName = "development", label = "Buy the toolkit" }: { productId?: string; productName?: string; label?: string } = {}) {
  const ref = useRef<HTMLAnchorElement>(null);

  // Payhip's script restyles .payhip-buy-button (default green) after it loads;
  // re-assert the brand orange with !important, a few times to catch it.
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const paint = () => {
      el.style.setProperty("background", C.terra, "important");
      el.style.setProperty("color", C.cream, "important");
    };
    paint();
    const timers = [150, 600, 1500, 3000].map((t) => window.setTimeout(paint, t));
    return () => timers.forEach(clearTimeout);
  }, []);

  return (
    <a
      ref={ref}
      href={`https://payhip.com/b/${productId}`}
      className="payhip-buy-button transition-opacity hover:opacity-90"
      data-product={productId}
      onClick={() => ga("toolkit_buy_click", { product: productName })}
      style={{ fontFamily: SANS, fontSize: 16, fontWeight: 500, color: C.cream, background: C.terra, padding: "15px 34px", borderRadius: 40, display: "inline-block", textDecoration: "none" }}
    >
      {label}
    </a>
  );
}

/** Secondary text link to the full Payhip listing. */
export function SeeInsideLink({ productId = "ocvs9", productName = "development" }: { productId?: string; productName?: string } = {}) {
  return (
    <a
      href={`https://payhip.com/b/${productId}`}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => ga("toolkit_see_inside", { product: productName })}
      style={{ fontFamily: SANS, fontSize: 13, letterSpacing: ".08em", textTransform: "uppercase", color: C.ox }}
      className="transition-opacity hover:opacity-60"
    >
      See everything inside<span className="ks-arrow" aria-hidden="true">&rarr;</span>
    </a>
  );
}

/** A "door" link (Narratives / GreenRoom) with its own GA event. */
export function DoorLink({
  href,
  event,
  external = false,
  tone = "terra",
  variant = "label",
  children,
}: {
  href: string;
  event: string;
  external?: boolean;
  /** terra reads on cream; peri reads on the oxblood band. */
  tone?: "terra" | "peri" | "cream";
  /** label = tracked uppercase; italic = Newsreader italic (the editorial "door"). */
  variant?: "label" | "italic";
  children: React.ReactNode;
}) {
  const color = tone === "peri" ? C.peri : tone === "cream" ? C.cream : C.terra;
  const style: React.CSSProperties =
    variant === "italic"
      ? { fontFamily: SERIF, fontStyle: "italic", fontSize: 17, color }
      : { fontFamily: SANS, fontSize: 12, letterSpacing: ".14em", textTransform: "uppercase", color };
  const onClick = () => ga(event);
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" onClick={onClick} style={style} className="transition-opacity hover:opacity-60">
      {children}
    </a>
  ) : (
    <Link href={href} onClick={onClick} style={style} className="transition-opacity hover:opacity-60">
      {children}
    </Link>
  );
}
