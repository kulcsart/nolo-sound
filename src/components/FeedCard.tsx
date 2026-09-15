"use client";

import { useState } from "react";
import type { FeedItem } from "@/lib/social/types";

type FeedCardProps = {
  item: FeedItem;
  sourceLabel: string;
  locale: "en" | "hu";
};

export function FeedCard({ item, sourceLabel, locale }: FeedCardProps) {
  // Social CDN image URLs expire; fall back to a text card instead of a broken image
  const [imageFailed, setImageFailed] = useState(false);
  const showImage = item.image && !imageFailed;

  const date = new Date(item.date).toLocaleDateString(
    locale === "hu" ? "hu-HU" : "en-US",
    { year: "numeric", month: "short", day: "numeric" },
  );

  return (
    <a
      href={item.url}
      target="_blank"
      rel="noopener noreferrer"
      className="news-card-hover flex h-full flex-col overflow-hidden rounded bg-[#231812]"
    >
      {showImage ? (
        <div className="relative aspect-square w-full overflow-hidden bg-espresso">
          {/* eslint-disable-next-line @next/next/no-img-element -- remote, short-lived social CDN URLs */}
          <img
            src={item.image}
            alt=""
            loading="lazy"
            onError={() => setImageFailed(true)}
            className="h-full w-full object-cover opacity-90 transition-transform duration-500 hover:scale-105"
          />
          {item.isVideo && (
            <span
              aria-hidden
              className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full bg-nearblack/70 text-[14px] text-ivory"
            >
              ▶
            </span>
          )}
        </div>
      ) : (
        <div className="h-[4px] w-full bg-gold/60" />
      )}

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div className="flex items-center justify-between gap-3 font-[family-name:var(--font-body)] text-[length:var(--text-date)] font-semibold uppercase tracking-wider">
          <span className="text-gold">
            {item.publisher ? `${sourceLabel} · ${item.publisher}` : sourceLabel}
          </span>
          <span className="shrink-0 text-warmtan">{date}</span>
        </div>
        {item.text && (
          <p
            className={
              item.source === "article"
                ? "font-[family-name:var(--font-heading)] text-[length:var(--text-h3)] text-ivory"
                : "line-clamp-4 whitespace-pre-line font-[family-name:var(--font-body)] text-[length:var(--text-body)] leading-[1.45] text-sand"
            }
          >
            {item.text}
          </p>
        )}
      </div>
    </a>
  );
}
