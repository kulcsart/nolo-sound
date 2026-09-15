import type { Artist } from "@/lib/content";
import { kvConfigured, kvGet, kvSet } from "@/lib/kv";
import {
  instagramFetchPosts,
  instagramNeedsRefresh,
  instagramRefresh,
} from "./instagram";
import { tiktokFetchVideos, tiktokNeedsRefresh, tiktokRefresh } from "./tiktok";
import type { FeedItem, Platform, StoredToken } from "./types";

export const tokenKey = (slug: string, platform: Platform) =>
  `social:${slug}:${platform}`;

export async function saveToken(slug: string, platform: Platform, token: StoredToken) {
  await kvSet(tokenKey(slug, platform), token);
}

export async function getStoredToken(slug: string, platform: Platform) {
  return kvConfigured ? kvGet<StoredToken>(tokenKey(slug, platform)) : null;
}

/** Returns a usable token, refreshing (and saving) it when it is close to expiry */
export async function getValidToken(
  slug: string,
  platform: Platform,
): Promise<StoredToken | null> {
  const token = await getStoredToken(slug, platform);
  if (!token) return null;

  const needsRefresh =
    platform === "instagram" ? instagramNeedsRefresh(token) : tiktokNeedsRefresh(token);
  if (!needsRefresh) return token;

  const refreshed =
    platform === "instagram" ? await instagramRefresh(token) : await tiktokRefresh(token);
  await saveToken(slug, platform, refreshed);
  return refreshed;
}

async function fetchPlatform(artist: Artist, platform: Platform): Promise<FeedItem[]> {
  try {
    const token = await getValidToken(artist.slug, platform);
    if (!token) return [];
    return platform === "instagram"
      ? await instagramFetchPosts(token)
      : await tiktokFetchVideos(token);
  } catch (error) {
    // One broken source must not take down the page
    console.error(`[feed] ${artist.slug}/${platform}:`, error);
    return [];
  }
}

export async function getArtistFeed(artist: Artist): Promise<FeedItem[]> {
  const [instagram, tiktok] = await Promise.all([
    fetchPlatform(artist, "instagram"),
    fetchPlatform(artist, "tiktok"),
  ]);

  const articles: FeedItem[] = (artist.articles ?? []).map((article) => ({
    id: `article-${article.url}`,
    source: "article",
    url: article.url,
    image: article.image,
    text: article.title,
    date: article.date,
    publisher: article.source,
  }));

  return [...instagram, ...tiktok, ...articles].sort(
    (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime(),
  );
}
