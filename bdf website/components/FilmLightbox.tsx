"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Pill } from "./Pill";
import { ArrowIcon, CloseIcon } from "./Icons";

export type Film = { id: string; label: string; src: string };

/**
 * Pills that play their film in an overlay rather than navigating away.
 *
 * One lightbox is shared by every button in the group, so the campaign page's
 * three films and the landing page's single one use the same component.
 */
export function FilmButtons({
  items,
  outline,
  fullPage,
}: {
  items: readonly Film[];
  outline?: boolean;
  /** Fills the viewport rather than sitting in a padded frame. */
  fullPage?: boolean;
}) {
  const [active, setActive] = useState<Film | null>(null);
  const close = useCallback(() => setActive(null), []);

  return (
    <>
      {items.map((film) => (
        <Pill
          key={film.id}
          label={film.label}
          icon={<ArrowIcon />}
          outline={outline}
          onClick={() => setActive(film)}
        />
      ))}
      {active && <Lightbox film={active} onClose={close} fullPage={fullPage} />}
    </>
  );
}

function Lightbox({
  film,
  onClose,
  fullPage,
}: {
  film: Film;
  onClose: () => void;
  fullPage?: boolean;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => setMounted(true), []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);

    // Stop the page behind the overlay from scrolling under it.
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    closeRef.current?.focus();

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  if (!mounted) return null;

  // Rendered on <body>, so no ancestor stacking or clipping context — the card
  // it is triggered from is itself a scroll container — can box the overlay in.
  return createPortal(
    <div
      className={fullPage ? "lightbox lightbox--full" : "lightbox"}
      role="dialog"
      aria-modal="true"
      aria-label={film.label}
      onClick={onClose}
    >
      <button
        type="button"
        ref={closeRef}
        className="lightbox__close"
        onClick={onClose}
        aria-label="Close video"
      >
        <CloseIcon />
      </button>

      {/* Clicks on the player itself must not reach the backdrop's close handler. */}
      <div className="lightbox__frame" onClick={(e) => e.stopPropagation()}>
        {/* key remounts the element when switching films, so the new source loads. */}
        <video key={film.src} src={film.src} controls autoPlay playsInline preload="metadata" />
        <p className="lightbox__label">{film.label}</p>
      </div>
    </div>,
    document.body
  );
}
