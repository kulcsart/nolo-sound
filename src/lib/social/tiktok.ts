/**
 * TikTok Login Kit + Display API (scopes: user.info.basic, video.list).
 * Access tokens last 24h, refresh tokens 365 days (renewed on every refresh).
 */
import type { FeedItem, StoredToken } from "./types";

export function tiktokAuthorizeUrl(redirectUri: string, state: string) {
  const params = new URLSearchParams({
    client_key: process.env.TIKTOK_CLIENT_KEY ?? "",
    redirect_uri: redirectUri,
    response_type: "code",
    scope: "user.info.basic,video.list",
    state,
  });
  return `https://www.tiktok.com/v2/auth/authorize/?${params}`;
}

interface TikTokTokenResponse {
  access_token: string;
  expires_in: number;
  refresh_token: string;
  refresh_expires_in: number;
  error?: string;
  error_description?: string;
}

async function requestToken(body: Record<string, string>): Promise<TikTokTokenResponse> {
  const res = await fetch("https://open.tiktokapis.com/v2/oauth/token/", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({
      client_key: process.env.TIKTOK_CLIENT_KEY ?? "",
      client_secret: process.env.TIKTOK_CLIENT_SECRET ?? "",
      ...body,
    }),
  });
  const data = (await res.json()) as TikTokTokenResponse;
  if (!res.ok || data.error) {
    throw new Error(`TikTok token: ${data.error_description ?? res.status}`);
  }
  return data;
}

function toStored(data: TikTokTokenResponse, accountName?: string): StoredToken {
  const now = Date.now();
  return {
    accessToken: data.access_token,
    expiresAt: now + data.expires_in * 1000,
    refreshToken: data.refresh_token,
    refreshExpiresAt: now + data.refresh_expires_in * 1000,
    issuedAt: now,
    accountName,
  };
}

export async function tiktokExchangeCode(
  code: string,
  redirectUri: string,
): Promise<StoredToken> {
  const data = await requestToken({
    code,
    grant_type: "authorization_code",
    redirect_uri: redirectUri,
  });

  const info = await fetch(
    "https://open.tiktokapis.com/v2/user/info/?fields=display_name",
    { headers: { Authorization: `Bearer ${data.access_token}` } },
  ).then((res) => res.json() as Promise<{ data?: { user?: { display_name?: string } } }>);

  return toStored(data, info.data?.user?.display_name);
}

/** Refresh when less than 10 minutes remain */
export function tiktokNeedsRefresh(token: StoredToken) {
  return token.expiresAt - Date.now() < 10 * 60 * 1000;
}

export async function tiktokRefresh(token: StoredToken): Promise<StoredToken> {
  const data = await requestToken({
    grant_type: "refresh_token",
    refresh_token: token.refreshToken ?? "",
  });
  return toStored(data, token.accountName);
}

interface TikTokVideo {
  id: string;
  title?: string;
  video_description?: string;
  cover_image_url?: string;
  share_url: string;
  create_time: number;
}

export async function tiktokFetchVideos(token: StoredToken): Promise<FeedItem[]> {
  const res = await fetch(
    "https://open.tiktokapis.com/v2/video/list/?fields=id,title,video_description,cover_image_url,share_url,create_time",
    {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token.accessToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ max_count: 20 }),
    },
  );
  if (!res.ok) throw new Error(`TikTok videos ${res.status}: ${await res.text()}`);

  const { data } = (await res.json()) as { data: { videos: TikTokVideo[] } };
  return data.videos.map((video) => ({
    id: `tt-${video.id}`,
    source: "tiktok",
    url: video.share_url,
    image: video.cover_image_url,
    text: video.video_description || video.title || "",
    date: new Date(video.create_time * 1000).toISOString(),
    isVideo: true,
  }));
}
