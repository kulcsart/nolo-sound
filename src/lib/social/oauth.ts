import type { Platform } from "./types";
import { instagramAuthorizeUrl, instagramExchangeCode } from "./instagram";
import { tiktokAuthorizeUrl, tiktokExchangeCode } from "./tiktok";

/** Must match the redirect URI registered in the Meta / TikTok developer app */
export function redirectUri(platform: Platform, requestUrl: string) {
  const base = process.env.SITE_URL ?? new URL(requestUrl).origin;
  return `${base}/api/connect/${platform}/callback`;
}

export function authorizeUrl(platform: Platform, redirect: string, state: string) {
  return platform === "instagram"
    ? instagramAuthorizeUrl(redirect, state)
    : tiktokAuthorizeUrl(redirect, state);
}

export function exchangeCode(platform: Platform, code: string, redirect: string) {
  return platform === "instagram"
    ? instagramExchangeCode(code, redirect)
    : tiktokExchangeCode(code, redirect);
}

export function isAdminKey(key: string | null | undefined) {
  return Boolean(process.env.CONNECT_SECRET) && key === process.env.CONNECT_SECRET;
}
