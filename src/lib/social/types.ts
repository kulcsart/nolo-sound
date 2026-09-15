export type Platform = "instagram" | "tiktok";

export const platforms: Platform[] = ["instagram", "tiktok"];

export function isPlatform(value: string): value is Platform {
  return (platforms as string[]).includes(value);
}

export interface StoredToken {
  accessToken: string;
  /** epoch ms */
  expiresAt: number;
  refreshToken?: string;
  /** epoch ms */
  refreshExpiresAt?: number;
  accountName?: string;
  /** epoch ms — Instagram tokens can only be refreshed once they are 24h old */
  issuedAt: number;
}

export interface FeedItem {
  id: string;
  source: Platform | "article";
  url: string;
  image?: string;
  text: string;
  /** ISO date */
  date: string;
  isVideo?: boolean;
  /** Publication name for articles */
  publisher?: string;
}
