"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import type { ArtistPhoto } from "@/lib/content";

type ArtistGalleryProps = {
  photos: ArtistPhoto[];
  /** Alt text of each photo, e.g. "Photo of Vakter Alexandra" */
  alt: string;
  labels: { close: string; previous: string; next: string };
};

/** Photo wall (photos keep their own shape) that opens a full-screen viewer on click */
export function ArtistGallery({ photos, alt, labels }: ArtistGalleryProps) {
  const [open, setOpen] = useState<number | null>(null);
  const touchStartX = useRef<number | null>(null);

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (delta: number) =>
      setOpen((i) => (i === null ? i : (i + delta + photos.length) % photos.length)),
    [photos.length],
  );

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowLeft") step(-1);
      if (e.key === "ArrowRight") step(1);
    };
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = overflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, close, step]);

  const current = open === null ? null : photos[open];

  return (
    <>
      <div className="columns-2 gap-4 lg:columns-3 lg:gap-6">
        {photos.map((photo, i) => (
          <button
            key={photo.src}
            type="button"
            onClick={() => setOpen(i)}
            className="group mb-4 block w-full overflow-hidden break-inside-avoid lg:mb-6"
          >
            <Image
              src={photo.src}
              alt={alt}
              width={photo.width}
              height={photo.height}
              sizes="(min-width: 1024px) 400px, 50vw"
              className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>

      {current && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/95"
          onClick={close}
          onTouchStart={(e) => (touchStartX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchStartX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchStartX.current;
            if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
            touchStartX.current = null;
          }}
        >
          <Image
            key={current.src}
            src={current.src}
            alt={alt}
            width={current.width}
            height={current.height}
            sizes="100vw"
            className="max-h-[90vh] w-auto max-w-[92vw] object-contain"
            onClick={(e) => e.stopPropagation()}
          />

          <button
            type="button"
            aria-label={labels.close}
            onClick={close}
            className="absolute right-4 top-4 p-2 text-sand transition-colors hover:text-gold"
          >
            <X size={32} />
          </button>
          <button
            type="button"
            aria-label={labels.previous}
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className="absolute left-2 top-1/2 -translate-y-1/2 p-2 text-sand transition-colors hover:text-gold md:left-6"
          >
            <ChevronLeft size={40} />
          </button>
          <button
            type="button"
            aria-label={labels.next}
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className="absolute right-2 top-1/2 -translate-y-1/2 p-2 text-sand transition-colors hover:text-gold md:right-6"
          >
            <ChevronRight size={40} />
          </button>
          <span className="absolute bottom-4 left-1/2 -translate-x-1/2 font-[family-name:var(--font-body)] text-[length:var(--text-label)] text-warmtan">
            {open! + 1} / {photos.length}
          </span>
        </div>
      )}
    </>
  );
}
