/**
 * Instagram API with Instagram Login (professional accounts: Creator / Business).
 * Long-lived tokens last 60 days and are refreshed before they expire.
 */
import type { FeedItem, StoredToken } from "./types";

const DAY = 24 * 60 * 60 * 1000;

export function instagramAuthorizeUrl(redirectUri: string, state: string) {
  const params = new URLSearchParams({
    client_id: process.env.INSTAGRAM_APP_ID ?? "",
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "instagram_business_basic",
    state,
  });
  return `https://www.instagram.com/oauth/authorize?${params}`;
}

async function json<T>(res: Response): Promise<T> {
  if (!res.ok) throw new Error(`Instagram ${res.status}: ${await res.text()}`);
  return res.json() as Promise<T>;
}

export async function instagramExchangeCode(
  code: string,
  redirectUri: string,
): Promise<StoredToken> {
  const shortLived = await json<
    | { access_token: string }
    | { data: { access_token: string }[] }
  >(
    await fetch("https://api.instagram.com/oauth/access_token", {
      method: "POST",
      body: new URLSearchParams({
        client_id: process.env.INSTAGRAM_APP_ID ?? "",
        client_secret: process.env.INSTAGRAM_APP_SECRET ?? "",
        grant_type: "authorization_code",
        redirect_uri: redirectUri,
        // Instagram appends "#_" to the code in the redirect
        code: code.replace(/#_$/, ""),
      }),
    }),
  );
  const shortToken =
    "data" in shortLived ? shortLived.data[0].access_token : shortLived.access_token;

  const longLived = await json<{ access_token: string; expires_in: number }>(
    await fetch(
      `https://graph.instagram.com/access_token?${new URLSearchParams({
        grant_type: "ig_exchange_token",
        client_secret: process.env.INSTAGRAM_APP_SECRET ?? "",
        access_token: shortToken,
      })}`,
    ),
  );

  const me = await json<{ username?: string }>(
    await fetch(
      `https://graph.instagram.com/me?fields=username&access_token=${longLived.access_token}`,
    ),
  );

  const now = Date.now();
  return {
    accessToken: longLived.access_token,
    expiresAt: now + longLived.expires_in * 1000,
    issuedAt: now,
    accountName: me.username,
  };
}

/** Refresh when less than 7 days remain (token must be at least 24h old) */
export function instagramNeedsRefresh(token: StoredToken) {
  const now = Date.now();
  return token.expiresAt - now < 7 * DAY && now - token.issuedAt > DAY;
}

export async function instagramRefresh(token: StoredToken): Promise<StoredToken> {
  const data = await json<{ access_token: string; expires_in: number }>(
    await fetch(
      `https://graph.instagram.com/refresh_access_token?${new URLSearchParams({
        grant_type: "ig_refresh_token",
        access_token: token.accessToken,
      })}`,
    ),
  );
  const now = Date.now();
  return {
    ...token,
    accessToken: data.access_token,
    expiresAt: now + data.expires_in * 1000,
    issuedAt: now,
  };
}

interface InstagramMedia {
  id: string;
  caption?: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
  timestamp: string;
}

export async function instagramFetchPosts(token: StoredToken): Promise<FeedItem[]> {
  const params = new URLSearchParams({
    fields: "id,caption,media_type,media_url,thumbnail_url,permalink,timestamp",
    limit: "24",
    access_token: token.accessToken,
  });
  const { data } = await json<{ data: InstagramMedia[] }>(
    await fetch(`https://graph.instagram.com/me/media?${params}`),
  );

  return data.map((media) => ({
    id: `ig-${media.id}`,
    source: "instagram",
    url: media.permalink,
    image:
      media.media_type === "VIDEO"
        ? media.thumbnail_url
        : (media.media_url ?? media.thumbnail_url),
    text: media.caption ?? "",
    date: media.timestamp,
    isVideo: media.media_type === "VIDEO",
  }));
}
